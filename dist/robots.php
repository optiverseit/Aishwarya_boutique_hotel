<?php
header('Content-Type: text/plain; charset=UTF-8');
header('Cache-Control: public, max-age=3600');

$allowedHosts = [
    'aishwaryaboutiquehotel.com',
    'www.aishwaryaboutiquehotel.com',
    'aishwaryaboutiquehotel.com.np',
    'www.aishwaryaboutiquehotel.com.np',
];

$rawHost = $_SERVER['HTTP_HOST'] ?? '';
$host = strtolower(preg_replace('/:\d+$/', '', trim($rawHost)));

if (!in_array($host, $allowedHosts, true)) {
    $host = 'aishwaryaboutiquehotel.com';
}

echo "User-agent: *\n";
echo "Allow: /\n\n";
echo "Sitemap: https://{$host}/sitemap.xml\n";
