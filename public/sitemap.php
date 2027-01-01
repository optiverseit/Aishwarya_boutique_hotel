<?php
header('Content-Type: application/xml; charset=UTF-8');
header('Cache-Control: public, max-age=300');
header('X-Robots-Tag: noindex, follow');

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
$apiBase = 'https://api.aishwaryaboutiquehotel.com.np/api';
$cacheFile = rtrim(sys_get_temp_dir(), '/\\') . '/abh_sitemap_' . md5($host) . '.xml';
$cacheTtl = 300; // 5 minutes auto-sync with backend CMS
$forceRefresh = isset($_GET['refresh']) && $_GET['refresh'] === '1';

if (!$forceRefresh && is_file($cacheFile) && (time() - filemtime($cacheFile)) < $cacheTtl) {
    $cachedXml = @file_get_contents($cacheFile);
    if ($cachedXml !== false && str_contains($cachedXml, '<urlset')) {
        echo $cachedXml;
        exit;
    }
}

function fetchApiJson(string $url): array
{
    $raw = false;
    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => 3,
            CURLOPT_CONNECTTIMEOUT => 2,
            CURLOPT_FOLLOWLOCATION => true,
            CURLOPT_HTTPHEADER => ['Accept: application/json', 'User-Agent: ABH-Sitemap-Sync/1.0'],
        ]);
        $raw = curl_exec($ch);
        $code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);
        if ($code >= 400) {
            $raw = false;
        }
    } else {
        $ctx = stream_context_create([
            'http' => [
                'timeout' => 3,
                'header' => "Accept: application/json\r\nUser-Agent: ABH-Sitemap-Sync/1.0\r\n",
            ],
        ]);
        $raw = @file_get_contents($url, false, $ctx);
    }

    if (!is_string($raw) || $raw === '') {
        return [];
    }

    $decoded = json_decode($raw, true);
    if (!is_array($decoded)) {
        return [];
    }

    if (isset($decoded['data']) && is_array($decoded['data'])) {
        return $decoded['data'];
    }
    return array_is_list($decoded) ? $decoded : [];
}

function isPublishedItem(array $item): bool
{
    if (!isset($item['status'])) {
        return true;
    }
    $status = strtolower(trim((string) $item['status']));
    return !in_array($status, ['inactive', 'draft', 'archived', 'disabled', '0', 'false'], true);
}

function resolveSlug(array $item): string
{
    foreach (['slug', 'id'] as $key) {
        if (!empty($item[$key])) {
            return trim((string) $item[$key]);
        }
    }
    return '';
}

function resolveLastMod(array $item, string $fallbackDate): string
{
    foreach (['updated_at', 'created_at'] as $key) {
        if (!empty($item[$key])) {
            $ts = strtotime((string) $item[$key]);
            if ($ts !== false) {
                return gmdate('Y-m-d', $ts);
            }
        }
    }
    return $fallbackDate;
}

function resolveImageUrl(array $item, string $apiOrigin): string
{
    $candidates = [];
    foreach (['image_url', 'image', 'featured_image', 'cover_image', 'thumbnail'] as $key) {
        if (!empty($item[$key]) && is_string($item[$key])) {
            $candidates[] = $item[$key];
        }
    }
    if (!empty($item['images']) && is_array($item['images'])) {
        $first = $item['images'][0] ?? null;
        if (is_string($first)) {
            $candidates[] = $first;
        } elseif (is_array($first) && !empty($first['url'])) {
            $candidates[] = (string) $first['url'];
        }
    }
    foreach ($candidates as $img) {
        $img = trim($img);
        if ($img === '') {
            continue;
        }
        if (preg_match('/^https?:\/\//i', $img)) {
            return $img;
        }
        return rtrim($apiOrigin, '/') . '/' . ltrim($img, '/');
    }
    return '';
}

$today = gmdate('Y-m-d');
$urls = [
    ['loc' => "{$baseUrl}/", 'lastmod' => $today, 'changefreq' => 'daily', 'priority' => '1.0', 'image' => "{$baseUrl}/og-hotel.jpg", 'title' => 'Aishwarya Boutique Hotel Pvt. Ltd. Kathmandu'],
    ['loc' => "{$baseUrl}/about", 'lastmod' => $today, 'changefreq' => 'monthly', 'priority' => '0.8'],
    ['loc' => "{$baseUrl}/rooms", 'lastmod' => $today, 'changefreq' => 'daily', 'priority' => '0.9'],
    ['loc' => "{$baseUrl}/dining", 'lastmod' => $today, 'changefreq' => 'weekly', 'priority' => '0.8'],
    ['loc' => "{$baseUrl}/offers", 'lastmod' => $today, 'changefreq' => 'weekly', 'priority' => '0.9'],
    ['loc' => "{$baseUrl}/experiences", 'lastmod' => $today, 'changefreq' => 'weekly', 'priority' => '0.8'],
    ['loc' => "{$baseUrl}/kathmandu", 'lastmod' => $today, 'changefreq' => 'weekly', 'priority' => '0.8'],
    ['loc' => "{$baseUrl}/gallery", 'lastmod' => $today, 'changefreq' => 'monthly', 'priority' => '0.7'],
    ['loc' => "{$baseUrl}/contact", 'lastmod' => $today, 'changefreq' => 'monthly', 'priority' => '0.8'],
];

$dynamicSources = [
    ['endpoint' => '/rooms', 'prefix' => '/rooms/', 'changefreq' => 'weekly', 'priority' => '0.85', 'titleKeys' => ['name', 'title']],
    ['endpoint' => '/dining', 'prefix' => '/dining/', 'changefreq' => 'weekly', 'priority' => '0.75', 'titleKeys' => ['name', 'title']],
    ['endpoint' => '/offers', 'prefix' => '/offers/', 'changefreq' => 'weekly', 'priority' => '0.85', 'titleKeys' => ['title', 'name']],
    ['endpoint' => '/experiences', 'prefix' => '/experiences/', 'changefreq' => 'weekly', 'priority' => '0.75', 'titleKeys' => ['title', 'name']],
    ['endpoint' => '/blogs', 'prefix' => '/kathmandu/', 'changefreq' => 'weekly', 'priority' => '0.75', 'titleKeys' => ['title', 'name']],
];

$seenLocs = array_flip(array_column($urls, 'loc'));
$apiOrigin = 'https://api.aishwaryaboutiquehotel.com.np';

foreach ($dynamicSources as $source) {
    $items = fetchApiJson($apiBase . $source['endpoint']);
    foreach ($items as $item) {
        if (!is_array($item) || !isPublishedItem($item)) {
            continue;
        }
        $slug = resolveSlug($item);
        if ($slug === '') {
            continue;
        }
        $loc = $baseUrl . $source['prefix'] . rawurlencode($slug);
        if (isset($seenLocs[$loc])) {
            continue;
        }
        $seenLocs[$loc] = true;

        $title = '';
        foreach ($source['titleKeys'] as $tk) {
            if (!empty($item[$tk])) {
                $title = trim(strip_tags((string) $item[$tk]));
                break;
            }
        }

        $urls[] = [
            'loc' => $loc,
            'lastmod' => resolveLastMod($item, $today),
            'changefreq' => $source['changefreq'],
            'priority' => $source['priority'],
            'image' => resolveImageUrl($item, $apiOrigin),
            'title' => $title,
        ];
    }
}

$xml = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n";
$xml .= "<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\" xmlns:image=\"http://www.google.com/schemas/sitemap-image/1.1\">\n";
foreach ($urls as $entry) {
    $loc = htmlspecialchars($entry['loc'], ENT_XML1, 'UTF-8');
    $xml .= "  <url>\n";
    $xml .= "    <loc>{$loc}</loc>\n";
    if (!empty($entry['lastmod'])) {
        $xml .= "    <lastmod>{$entry['lastmod']}</lastmod>\n";
    }
    $xml .= "    <changefreq>{$entry['changefreq']}</changefreq>\n";
    $xml .= "    <priority>{$entry['priority']}</priority>\n";
    if (!empty($entry['image'])) {
        $imgLoc = htmlspecialchars($entry['image'], ENT_XML1, 'UTF-8');
        $xml .= "    <image:image>\n";
        $xml .= "      <image:loc>{$imgLoc}</image:loc>\n";
        if (!empty($entry['title'])) {
            $imgTitle = htmlspecialchars($entry['title'], ENT_XML1, 'UTF-8');
            $xml .= "      <image:title>{$imgTitle}</image:title>\n";
        }
        $xml .= "    </image:image>\n";
    }
    $xml .= "  </url>\n";
}
$xml .= "</urlset>\n";

@file_put_contents($cacheFile, $xml);
echo $xml;
