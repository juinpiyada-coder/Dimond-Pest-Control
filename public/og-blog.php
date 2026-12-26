<?php
header('Content-Type: text/html; charset=UTF-8');

$siteUrl = 'https://diamondpestcontrolpvt.com';
$apiBase = 'https://dimondpastbe.com';
$defaultTitle = 'Diamond Pest Control | Best Pest Control in Kolkata';
$defaultDesc = 'Diamond Pest Control offers government-approved, eco-friendly pest control in Kolkata.';
$defaultImage = $siteUrl . '/logo1.png';

$requestUri = $_SERVER['REQUEST_URI'] ?? '';
$path = parse_url($requestUri, PHP_URL_PATH) ?: '';
$slug = '';
if (preg_match('#^/blog/([^/?]+)#', $path, $m)) {
    $slug = urldecode($m[1]);
}

$title = $defaultTitle;
$desc = $defaultDesc;
$image = $defaultImage;
$pageUrl = $siteUrl . ($path ?: '/');

if ($slug !== '') {
    $ctx = stream_context_create([
        'http' => [
            'timeout' => 5,
            'ignore_errors' => true,
        ],
    ]);

    $json = @file_get_contents($apiBase . '/api/blogs', false, $ctx);
    if ($json !== false) {
        $blogs = json_decode($json, true);
        if (is_array($blogs)) {
            $matched = null;
            foreach ($blogs as $b) {
                $id = (string)($b['blog_id'] ?? $b['id'] ?? '');
                $bSlug = $b['slug'] ?? '';
                if ($bSlug === '' && !empty($b['title'])) {
                    $bSlug = strtolower(trim(preg_replace('/[^a-zA-Z0-9]+/', '-', $b['title']), '-'));
                }
                if ($slug === $id || $slug === $bSlug || str_ends_with($slug, '-' . $id)) {
                    $matched = $b;
                    break;
                }
            }

            if ($matched) {
                if (!empty($matched['title'])) {
                    $title = $matched['title'] . ' | Diamond Pest Control Kolkata';
                }
                if (!empty($matched['short_description'])) {
                    $desc = $matched['short_description'];
                }
                if (!empty($matched['featured_image'])) {
                    $img = $matched['featured_image'];
                    if (str_starts_with($img, 'http://') || str_starts_with($img, 'https://')) {
                        $image = $img;
                    } elseif (str_starts_with($img, '/')) {
                        $image = $apiBase . $img;
                    } else {
                        $image = $apiBase . '/' . $img;
                    }
                }
            }
        }
    }
}

$e = fn($v) => htmlspecialchars((string)$v, ENT_QUOTES, 'UTF-8');
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title><?= $e($title) ?></title>
  <meta name="description" content="<?= $e($desc) ?>" />
  <meta property="og:type" content="article" />
  <meta property="og:url" content="<?= $e($pageUrl) ?>" />
  <meta property="og:title" content="<?= $e($title) ?>" />
  <meta property="og:description" content="<?= $e($desc) ?>" />
  <meta property="og:image" content="<?= $e($image) ?>" />
  <meta property="og:image:secure_url" content="<?= $e($image) ?>" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:url" content="<?= $e($pageUrl) ?>" />
  <meta name="twitter:title" content="<?= $e($title) ?>" />
  <meta name="twitter:description" content="<?= $e($desc) ?>" />
  <meta name="twitter:image" content="<?= $e($image) ?>" />
</head>
<body>
  <p><?= $e($title) ?></p>
</body>
</html>
