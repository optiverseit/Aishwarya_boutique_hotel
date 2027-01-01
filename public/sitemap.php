<?php
header('Content-Type: application/xml; charset=UTF-8');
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

$baseUrl = "https://{$host}";

$routes = [
    ['path' => '/', 'changefreq' => 'weekly', 'priority' => '1.0'],
    ['path' => '/about', 'changefreq' => 'monthly', 'priority' => '0.8'],
    ['path' => '/rooms', 'changefreq' => 'weekly', 'priority' => '0.9'],
    ['path' => '/dining', 'changefreq' => 'weekly', 'priority' => '0.8'],
    ['path' => '/offers', 'changefreq' => 'weekly', 'priority' => '0.8'],
    ['path' => '/experiences', 'changefreq' => 'weekly', 'priority' => '0.8'],
    ['path' => '/kathmandu', 'changefreq' => 'monthly', 'priority' => '0.7'],
    ['path' => '/gallery', 'changefreq' => 'monthly', 'priority' => '0.7'],
    ['path' => '/contact', 'changefreq' => 'monthly', 'priority' => '0.8'],
];

echo "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n";
echo "<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n";
foreach ($routes as $route) {
    $loc = htmlspecialchars($baseUrl . $route['path'], ENT_XML1, 'UTF-8');
    echo "  <url>\n";
    echo "    <loc>{$loc}</loc>\n";
    echo "    <changefreq>{$route['changefreq']}</changefreq>\n";
    echo "    <priority>{$route['priority']}</priority>\n";
    echo "  </url>\n";
}
echo "</urlset>\n";
