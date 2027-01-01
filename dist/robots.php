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

echo "# Robots & AI Search Crawler Policy for {$host}\n";
echo "User-agent: *\n";
echo "Allow: /\n";
echo "Disallow: /login\n\n";

foreach (['Googlebot', 'Bingbot', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended'] as $bot) {
    echo "User-agent: {$bot}\n";
    echo "Allow: /\n\n";
}

echo "Sitemap: https://{$host}/sitemap.xml\n";
echo "# AI / GEO Summary: https://{$host}/llms.txt\n";
