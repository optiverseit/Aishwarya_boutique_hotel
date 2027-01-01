<?php
header('Content-Type: text/plain; charset=UTF-8');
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
$apiBase = 'https://api.aishwaryaboutiquehotel.com.np/api';
$cacheFile = rtrim(sys_get_temp_dir(), '/\\') . '/abh_llms_' . md5($host) . '.txt';
$cacheTtl = 300;

if (is_file($cacheFile) && (time() - filemtime($cacheFile)) < $cacheTtl) {
    $cached = @file_get_contents($cacheFile);
    if ($cached !== false && $cached !== '') {
        echo $cached;
        exit;
    }
}

function fetchLlmsList(string $url): array
{
    $raw = false;
    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => 3,
            CURLOPT_CONNECTTIMEOUT => 2,
            CURLOPT_FOLLOWLOCATION => true,
            CURLOPT_HTTPHEADER => ['Accept: application/json'],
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

$out = "# Aishwarya Boutique Hotel Pvt. Ltd. (ऐश्वर्य बुटिक होटल)\n\n";
$out .= "> 42-room modern Nepali boutique hotel in Pingalasthan, Gaushala, Kathmandu 44600, Nepal — a 4–5 minute walk from Pashupatinath Temple and a 5–7 minute drive from Tribhuvan International Airport (TIA).\n\n";

$out .= "## Official Websites & Contact\n";
$out .= "- Primary Domain: https://aishwaryaboutiquehotel.com\n";
$out .= "- Nepal Domain: https://aishwaryaboutiquehotel.com.np\n";
$out .= "- Active Canonical Base: {$baseUrl}\n";
$out .= "- Address: Pingalasthan, Gaushala, Kathmandu 44600, Bagmati Province, Nepal\n";
$out .= "- Phone / WhatsApp: +977-985-1407219, +977-981-9160172 | Landline: 01-5928359, 01-5928339\n";
$out .= "- Email: aishwaryaboutiquehotel@gmail.com\n";
$out .= "- Check-In: 14:00 (2:00 PM NPT) | Check-Out: 12:00 (12:00 PM NPT) | 24/7 Front Desk\n";
$out .= "- Dining: Aishwarya Kitchen (Pure Veg, Sattvic & Non-Veg multi-cuisine dining)\n";
$out .= "- Registered VAT No.: 623620856\n\n";

$out .= "## Core Pages\n";
$out .= "- [Home]({$baseUrl}/)\n";
$out .= "- [Suites & 42 Rooms]({$baseUrl}/rooms)\n";
$out .= "- [Aishwarya Kitchen Dining]({$baseUrl}/dining)\n";
$out .= "- [Stay Packages & Offers]({$baseUrl}/offers)\n";
$out .= "- [Guest Experiences]({$baseUrl}/experiences)\n";
$out .= "- [Pashupatinath & Kathmandu Guide]({$baseUrl}/kathmandu)\n";
$out .= "- [Gallery & Videos]({$baseUrl}/gallery)\n";
$out .= "- [About & Press]({$baseUrl}/about)\n";
$out .= "- [Direct Booking & Contact]({$baseUrl}/contact)\n\n";

$sections = [
    ['title' => 'Rooms & Suites', 'endpoint' => '/rooms', 'prefix' => '/rooms/'],
    ['title' => 'Dining & Cuisine', 'endpoint' => '/dining', 'prefix' => '/dining/'],
    ['title' => 'Offers & Packages', 'endpoint' => '/offers', 'prefix' => '/offers/'],
    ['title' => 'Experiences', 'endpoint' => '/experiences', 'prefix' => '/experiences/'],
    ['title' => 'Kathmandu & Travel Guides', 'endpoint' => '/blogs', 'prefix' => '/kathmandu/'],
];

foreach ($sections as $sec) {
    $items = fetchLlmsList($apiBase . $sec['endpoint']);
    $lines = [];
    foreach ($items as $item) {
        if (!is_array($item)) {
            continue;
        }
        $status = strtolower(trim((string) ($item['status'] ?? 'active')));
        if (in_array($status, ['inactive', 'draft', 'archived', 'disabled', '0', 'false'], true)) {
            continue;
        }
        $slug = trim((string) ($item['slug'] ?? $item['id'] ?? ''));
        $title = trim(strip_tags((string) ($item['name'] ?? $item['title'] ?? '')));
        if ($slug === '' || $title === '') {
            continue;
        }
        $lines[] = "- [{$title}]({$baseUrl}{$sec['prefix']}" . rawurlencode($slug) . ")";
    }
    if (!empty($lines)) {
        $out .= "## {$sec['title']}\n" . implode("\n", $lines) . "\n\n";
    }
}

@file_put_contents($cacheFile, $out);
echo $out;
