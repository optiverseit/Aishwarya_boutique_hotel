<?php
header('Content-Type: text/html; charset=UTF-8');
header('Cache-Control: public, max-age=300');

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
$apiOrigin = 'https://api.aishwaryaboutiquehotel.com.np';
$apiBase = "{$apiOrigin}/api";

$section = strtolower(trim((string) ($_GET['section'] ?? '')));
$slug = trim((string) ($_GET['slug'] ?? ''));

$sectionMap = [
    'rooms' => [
        'endpoint' => '/rooms/',
        'schemaType' => 'HotelRoom',
        'sectionName' => 'Rooms & Suites',
        'indexTitle' => 'Suites & 42 Boutique Rooms | Aishwarya Boutique Hotel Kathmandu',
        'indexDesc' => 'Explore 42 comfortable rooms & suites near Pashupatinath Temple and Kathmandu Airport. Transparent NPR & USD rates with direct booking benefits.',
        'indexSchema' => ['@type' => 'CollectionPage', 'name' => 'Suites & 42 Boutique Rooms'],
    ],
    'dining' => [
        'endpoint' => '/dining/',
        'schemaType' => 'MenuItem',
        'sectionName' => 'Aishwarya Kitchen',
        'indexTitle' => 'Aishwarya Kitchen | Veg, Sattvic & Non-Veg Dining in Gaushala, Kathmandu',
        'indexDesc' => 'Freshly prepared Pure Vegetarian, Sattvic (pilgrim-friendly), Nepali, Indian, and international cuisine at Aishwarya Kitchen in Pingalasthan, Kathmandu.',
        'indexSchema' => [
            '@type' => 'Restaurant',
            'name' => 'Aishwarya Kitchen',
            'servesCuisine' => ['Nepali', 'Indian', 'Sattvic', 'Vegetarian', 'Continental'],
            'priceRange' => '$$',
        ],
    ],
    'offers' => [
        'endpoint' => '/offers/',
        'schemaType' => 'Offer',
        'sectionName' => 'Stay Packages',
        'indexTitle' => 'Direct Stay Packages & Offers | Aishwarya Boutique Hotel Kathmandu',
        'indexDesc' => 'Exclusive direct-booking hotel packages, pilgrimage stays near Pashupatinath, transit offers near TIA Airport, and seasonal deals in Kathmandu.',
        'indexSchema' => ['@type' => 'OfferCatalog', 'name' => 'Direct Stay Packages & Offers'],
    ],
    'experiences' => [
        'endpoint' => '/experiences/',
        'schemaType' => 'TouristAttraction',
        'sectionName' => 'Guest Experiences',
        'indexTitle' => 'Guest Experiences & Curated Stays | Aishwarya Boutique Hotel Kathmandu',
        'indexDesc' => 'Curated spiritual, cultural, and hospitality experiences around Pashupatinath Temple, Boudhanath, and Kathmandu Valley.',
        'indexSchema' => ['@type' => 'CollectionPage', 'name' => 'Guest Experiences'],
    ],
    'kathmandu' => [
        'endpoint' => '/blogs/',
        'schemaType' => 'Article',
        'sectionName' => 'Kathmandu Guide',
        'indexTitle' => 'Pashupatinath & Kathmandu Travel Guide | Aishwarya Boutique Hotel',
        'indexDesc' => 'Local Kathmandu travel guides, Pashupatinath Temple walking routes, airport transit tips, and cultural stories from Gaushala, Kathmandu.',
        'indexSchema' => ['@type' => 'Blog', 'name' => 'Pashupatinath & Kathmandu Travel Guide'],
    ],
    'gallery' => [
        'endpoint' => '',
        'schemaType' => 'ImageGallery',
        'sectionName' => 'Gallery & Videos',
        'indexTitle' => 'Photo & Video Gallery | Aishwarya Boutique Hotel Kathmandu',
        'indexDesc' => 'View photos and videos of our 42 boutique rooms, Aishwarya Kitchen dining, lobby sanctuary, and nearby Pashupatinath landmarks.',
        'indexSchema' => ['@type' => 'ImageGallery', 'name' => 'Aishwarya Boutique Hotel Gallery'],
    ],
    'about' => [
        'endpoint' => '',
        'schemaType' => 'AboutPage',
        'sectionName' => 'About & Press',
        'indexTitle' => 'About & Press | Aishwarya Boutique Hotel Kathmandu',
        'indexDesc' => 'Learn about Aishwarya Boutique Hotel Pvt. Ltd. by Aishwarya Investment Group — modern Nepali hospitality, 42 quiet rooms, and 24/7 service in Gaushala, Kathmandu.',
        'indexSchema' => ['@type' => 'AboutPage', 'name' => 'About Aishwarya Boutique Hotel Pvt. Ltd.'],
    ],
    'contact' => [
        'endpoint' => '',
        'schemaType' => 'ContactPage',
        'sectionName' => 'Contact & Direct Booking',
        'indexTitle' => 'Contact & Direct Booking Desk | Aishwarya Boutique Hotel Kathmandu',
        'indexDesc' => 'Contact our 24/7 Reservations Desk in Pingalasthan, Gaushala, Kathmandu via phone, WhatsApp, or direct stay inquiry form.',
        'indexSchema' => ['@type' => 'ContactPage', 'name' => 'Direct Reservations Desk'],
    ],
];

if (!isset($sectionMap[$section])) {
    $fallback = __DIR__ . '/index.html';
    if (is_file($fallback)) {
        readfile($fallback);
    }
    exit;
}

$cfg = $sectionMap[$section];
$esc = static fn(string $v): string => htmlspecialchars($v, ENT_QUOTES, 'UTF-8');

if ($slug === '' || $cfg['endpoint'] === '') {
    $canonical = "{$baseUrl}/{$section}";
    $image = "{$baseUrl}/og-hotel.jpg";
    $jsonLd = json_encode([
        '@context' => 'https://schema.org',
        '@graph' => [
            [
                '@type' => 'BreadcrumbList',
                'itemListElement' => [
                    ['@type' => 'ListItem', 'position' => 1, 'name' => 'Home', 'item' => "{$baseUrl}/"],
                    ['@type' => 'ListItem', 'position' => 2, 'name' => $cfg['sectionName'], 'item' => $canonical],
                ],
            ],
            array_merge($cfg['indexSchema'], ['url' => $canonical, 'description' => $cfg['indexDesc']]),
        ],
    ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);

    echo <<<HTML
<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{$esc($cfg['indexTitle'])}</title>
  <meta name="description" content="{$esc($cfg['indexDesc'])}" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <link rel="canonical" href="{$esc($canonical)}" />
  <link rel="alternate" hreflang="en" href="{$esc($canonical)}" />
  <link rel="alternate" hreflang="ne" href="{$esc($canonical)}?lang=ne" />
  <link rel="alternate" hreflang="x-default" href="{$esc($canonical)}" />
  <meta property="og:title" content="{$esc($cfg['indexTitle'])}" />
  <meta property="og:description" content="{$esc($cfg['indexDesc'])}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="{$esc($canonical)}" />
  <meta property="og:image" content="{$esc($image)}" />
  <meta property="og:site_name" content="Aishwarya Boutique Hotel Pvt. Ltd." />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="{$esc($cfg['indexTitle'])}" />
  <meta name="twitter:description" content="{$esc($cfg['indexDesc'])}" />
  <meta name="twitter:image" content="{$esc($image)}" />
  <script type="application/ld+json">{$jsonLd}</script>
</head>
<body>
  <main>
    <h1>{$esc($cfg['sectionName'])}</h1>
    <p>{$esc($cfg['indexDesc'])}</p>
    <p><a href="{$esc($canonical)}">View on Aishwarya Boutique Hotel</a></p>
  </main>
</body>
</html>
HTML;
    exit;
}
$cacheFile = rtrim(sys_get_temp_dir(), '/\\') . '/abh_prerender_' . md5("{$host}|{$section}|{$slug}") . '.html';
if (is_file($cacheFile) && (time() - filemtime($cacheFile)) < 300) {
    $cached = @file_get_contents($cacheFile);
    if ($cached !== false && $cached !== '') {
        echo $cached;
        exit;
    }
}

function fetchDetailItem(string $url): ?array
{
    $raw = false;
    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => 3,
            CURLOPT_CONNECTTIMEOUT => 2,
            CURLOPT_FOLLOWLOCATION => true,
            CURLOPT_HTTPHEADER => ['Accept: application/json', 'User-Agent: ABH-Prerender/1.0'],
        ]);
        $raw = curl_exec($ch);
        $code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);
        if ($code >= 400) {
            $raw = false;
        }
    } else {
        $ctx = stream_context_create(['http' => ['timeout' => 3]]);
        $raw = @file_get_contents($url, false, $ctx);
    }
    if (!is_string($raw) || $raw === '') {
        return null;
    }
    $decoded = json_decode($raw, true);
    if (!is_array($decoded)) {
        return null;
    }
    if (isset($decoded['data']) && is_array($decoded['data'])) {
        return $decoded['data'];
    }
    return $decoded;
}

$item = fetchDetailItem($apiBase . $cfg['endpoint'] . rawurlencode($slug));
if (!is_array($item) || empty($item)) {
    $fallback = __DIR__ . '/index.html';
    if (is_file($fallback)) {
        readfile($fallback);
    }
    exit;
}

$rawTitle = (string) ($item['name'] ?? $item['title'] ?? ucwords(str_replace(['-', '_'], ' ', $slug)));
$title = trim(strip_tags($rawTitle)) . " | {$cfg['sectionName']} — Aishwarya Boutique Hotel";

$rawDesc = (string) ($item['summary'] ?? $item['description'] ?? $item['tagline'] ?? $item['story'] ?? '');
$cleanDesc = trim(preg_replace('/\s+/', ' ', strip_tags($rawDesc)));
if ($cleanDesc === '') {
    $cleanDesc = "Explore {$rawTitle} at Aishwarya Boutique Hotel Pvt. Ltd. in Pingalasthan, Gaushala, Kathmandu — minutes from Pashupatinath Temple and Tribhuvan International Airport.";
}
$description = mb_substr($cleanDesc, 0, 160);

$image = "{$baseUrl}/og-hotel.jpg";
foreach (['image_url', 'image', 'featured_image', 'cover_image', 'thumbnail'] as $k) {
    if (!empty($item[$k]) && is_string($item[$k])) {
        $img = trim($item[$k]);
        $image = preg_match('/^https?:\/\//i', $img) ? $img : $apiOrigin . '/' . ltrim($img, '/');
        break;
    }
}
if ($image === "{$baseUrl}/og-hotel.jpg" && !empty($item['images']) && is_array($item['images'])) {
    $first = $item['images'][0] ?? null;
    $imgPath = is_string($first) ? $first : (is_array($first) ? (string) ($first['url'] ?? '') : '');
    if ($imgPath !== '') {
        $image = preg_match('/^https?:\/\//i', $imgPath) ? $imgPath : $apiOrigin . '/' . ltrim($imgPath, '/');
    }
}

$canonical = "{$baseUrl}/{$section}/" . rawurlencode($slug);
$ogType = $section === 'kathmandu' ? 'article' : 'website';

$schemaNode = [
    '@type' => $cfg['schemaType'],
    'name' => trim(strip_tags($rawTitle)),
    'description' => $description,
    'image' => $image,
    'url' => $canonical,
];
if ($cfg['schemaType'] === 'Article') {
    $schemaNode['headline'] = trim(strip_tags($rawTitle));
}
if ($cfg['schemaType'] === 'Offer' && !empty($item['base_npr'])) {
    $schemaNode['priceCurrency'] = 'NPR';
    $schemaNode['price'] = $item['base_npr'];
    $schemaNode['availability'] = 'https://schema.org/InStock';
}

$jsonLd = json_encode([
    '@context' => 'https://schema.org',
    '@graph' => [
        [
            '@type' => 'BreadcrumbList',
            'itemListElement' => [
                ['@type' => 'ListItem', 'position' => 1, 'name' => 'Home', 'item' => "{$baseUrl}/"],
                ['@type' => 'ListItem', 'position' => 2, 'name' => $cfg['sectionName'], 'item' => "{$baseUrl}/{$section}"],
                ['@type' => 'ListItem', 'position' => 3, 'name' => trim(strip_tags($rawTitle)), 'item' => $canonical],
            ],
        ],
        $schemaNode,
    ],
], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);

$html = <<<HTML
<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{$esc($title)}</title>
  <meta name="description" content="{$esc($description)}" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <link rel="canonical" href="{$esc($canonical)}" />
  <link rel="alternate" hreflang="en" href="{$esc($canonical)}" />
  <link rel="alternate" hreflang="ne" href="{$esc($canonical)}?lang=ne" />
  <link rel="alternate" hreflang="x-default" href="{$esc($canonical)}" />
  <meta property="og:title" content="{$esc($title)}" />
  <meta property="og:description" content="{$esc($description)}" />
  <meta property="og:type" content="{$esc($ogType)}" />
  <meta property="og:url" content="{$esc($canonical)}" />
  <meta property="og:image" content="{$esc($image)}" />
  <meta property="og:site_name" content="Aishwarya Boutique Hotel Pvt. Ltd." />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="{$esc($title)}" />
  <meta name="twitter:description" content="{$esc($description)}" />
  <meta name="twitter:image" content="{$esc($image)}" />
  <script type="application/ld+json">{$jsonLd}</script>
</head>
<body>
  <main>
    <h1>{$esc(trim(strip_tags($rawTitle)))}</h1>
    <p>{$esc($description)}</p>
    <p><a href="{$esc($canonical)}">View on Aishwarya Boutique Hotel</a></p>
  </main>
</body>
</html>
HTML;

@file_put_contents($cacheFile, $html);
echo $html;
