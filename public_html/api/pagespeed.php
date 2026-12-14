<?php
/**
 * GT Boost — proxy do Google PageSpeed Insights para o comando "audit" do terminal.
 * A chave fica FORA do public_html, em ../../gtboost-config.php (modelo em gtboost-config.example.php).
 * Limites: 5 testes por IP a cada 10 minutos; resultado em cache por 1 hora.
 */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function gtb_fail(int $code, string $msg): void {
    http_response_code($code);
    echo json_encode(['error' => $msg], JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET') gtb_fail(405, 'Método não permitido.');

$cfgFile = dirname(__DIR__, 2) . '/gtboost-config.php';
$cfg = is_file($cfgFile) ? (array) require $cfgFile : [];
$key = (string) ($cfg['PAGESPEED_API_KEY'] ?? (getenv('PAGESPEED_API_KEY') ?: ''));
if ($key === '') gtb_fail(503, 'O teste está temporariamente indisponível.');

// valida o endereço
$raw = trim((string) ($_GET['url'] ?? ''));
if ($raw === '' || strlen($raw) > 300) gtb_fail(400, 'Informe um endereço, como seusite.com.br.');
if (!preg_match('~^https?://~i', $raw)) $raw = 'https://' . $raw;
$p = parse_url($raw);
$host = strtolower((string) ($p['host'] ?? ''));
if (!$p || !in_array(strtolower($p['scheme'] ?? ''), ['http', 'https'], true)
    || !preg_match('/^(?=.{4,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/', $host)
    || filter_var($host, FILTER_VALIDATE_IP)) {
    gtb_fail(400, 'Use um domínio público, como seusite.com.br.');
}
$target = strtolower($p['scheme']) . '://' . $host . ($p['path'] ?? '/');

$tmp = rtrim(sys_get_temp_dir(), '/') . '/gtboost';
if (!is_dir($tmp)) @mkdir($tmp, 0700, true);

// limite por IP
$ip = (string) ($_SERVER['REMOTE_ADDR'] ?? '0');
$rlFile = $tmp . '/rl_' . hash('sha256', $ip);
$now = time();
$hits = [];
if (is_file($rlFile)) {
    $hits = array_values(array_filter((array) json_decode((string) file_get_contents($rlFile), true), function ($t) use ($now) { return is_int($t) && $t > $now - 600; }));
}
if (count($hits) >= 5) gtb_fail(429, 'Muitos testes seguidos. Tente de novo em alguns minutos.');

// cache
$cacheFile = $tmp . '/psi_' . hash('sha256', $target);
if (is_file($cacheFile) && filemtime($cacheFile) > $now - 3600) {
    echo file_get_contents($cacheFile);
    exit;
}

$hits[] = $now;
file_put_contents($rlFile, json_encode($hits), LOCK_EX);

$qs = http_build_query(['url' => $target, 'strategy' => 'mobile', 'locale' => 'pt_BR', 'key' => $key])
    . '&category=performance&category=accessibility&category=best-practices&category=seo';
$ch = curl_init('https://www.googleapis.com/pagespeedonline/v5/runPagespeed?' . $qs);
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 70,
    CURLOPT_CONNECTTIMEOUT => 10,
    CURLOPT_SSL_VERIFYPEER => true,
]);
$body = curl_exec($ch);
$status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($body === false) gtb_fail(504, 'O Google não respondeu a tempo.');
$j = json_decode((string) $body, true);
if (in_array($status, [400, 403, 429], true) && stripos((string) ($j['error']['message'] ?? ''), 'key') !== false || $status === 429) {
    gtb_fail(503, 'O teste está temporariamente indisponível.');
}
if ($status !== 200 || !isset($j['lighthouseResult'])) {
    gtb_fail(502, 'Não foi possível testar este endereço. Confira se o site está no ar.');
}

$lr = $j['lighthouseResult'];
$cat = $lr['categories'] ?? [];
$aud = $lr['audits'] ?? [];
$metric = function (string $id) use ($aud) { return isset($aud[$id]['displayValue']) ? (string) $aud[$id]['displayValue'] : null; };

$ops = [];
foreach ($aud as $a) {
    if (($a['details']['type'] ?? '') === 'opportunity' && isset($a['score']) && $a['score'] < 0.9) {
        $ops[] = [
            'title' => (string) ($a['title'] ?? ''),
            'savings' => isset($a['displayValue']) ? (string) $a['displayValue'] : '',
            'ms' => (float) ($a['details']['overallSavingsMs'] ?? 0),
        ];
    }
}
usort($ops, function ($x, $y) { return $y['ms'] <=> $x['ms']; });
$ops = array_map(function ($o) { return ['title' => $o['title'], 'savings' => $o['savings']]; }, array_slice($ops, 0, 3));

$out = json_encode([
    'url' => $target,
    'strategy' => 'mobile',
    'scores' => [
        'performance' => $cat['performance']['score'] ?? null,
        'accessibility' => $cat['accessibility']['score'] ?? null,
        'bestPractices' => $cat['best-practices']['score'] ?? null,
        'seo' => $cat['seo']['score'] ?? null,
    ],
    'metrics' => [
        'lcp' => $metric('largest-contentful-paint'),
        'cls' => $metric('cumulative-layout-shift'),
        'tbt' => $metric('total-blocking-time'),
        'fcp' => $metric('first-contentful-paint'),
    ],
    'opportunities' => $ops,
], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

file_put_contents($cacheFile, $out, LOCK_EX);
echo $out;
