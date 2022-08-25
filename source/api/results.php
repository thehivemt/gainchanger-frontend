<?php

$count = 1000;
$limit = empty($_REQUEST['limit']) ? 10 : $_REQUEST['limit'];
$offset = empty($_REQUEST['offset']) ? 10 : $_REQUEST['offset'];

$languages = [
	"Arabic",
	"Bengali",
	"Chinese",
	"English",
	"French",
	"German",
	"Hindi",
	"Italian",
	"Japanese",
	"Korean",
	"Lahnda",
	"Malay",
	"Marathi",
	"Persian",
	"Portuguese",
	"Russian",
	"Spanish",
	"Tamil",
	"Telugu",
	"Turkish",
	"Urdu",
	"Vietnamese",
];

$tld = [
	".com",
	".net",
	".org",
	".de",
	".icu",
	".uk",
	".ru",
	".info",
	".top",
	".xyz",
	".tk",
	".cn",
	".ga",
	".cf",
	".nl",
];

$niche = [
	"Crypto",
	"Casino",
	"Adult",
	"CBD",
	"Pay Day",
];

$domains = [
	"psu.edu",
	"trellian.com",
	"seattletimes.com",
	"cnn.com",
	"fc2.com",
	"netscape.com",
	"themeforest.net",
	"baidu.com",
	"shinystat.com",
	"studiopress.com",
	"intel.com",
	"huffingtonpost.com",
	"cdbaby.com",
	"dagondesign.com",
	"reference.com",
	"technorati.com",
	"redcross.org",
	"census.gov",
	"barnesandnoble.com",
	"cbc.ca",
	"bandcamp.com",
	"tamu.edu",
	"slate.com",
	"blogger.com",
	"tuttocitta.it",
	"posterous.com",
	"mozilla.com",
	"sohu.com",
	"sfgate.com",
	"nsw.gov.au",
	"acquirethisname.com",
	"sohu.com",
	"bluehost.com",
	"house.gov",
	"bbb.org",
	"merriam-webster.com",
	"uol.com.br",
	"rambler.ru",
	"tinyurl.com",
	"hatena.ne.jp",
	"shareasale.com",
	"disqus.com",
	"ibm.com",
	"sourceforge.net",
	"youtu.be",
	"wsj.com",
	"issuu.com",
	"e-recht24.de",
	"cdc.gov",
	"bbb.org",
];

// $key_values = array_column($records, 'first_name'); 
// array_multisort($key_values, SORT_ASC, $records);

$results = [];

for ($i = 0; $i < $limit; $i++) {

	$id = $offset + $i + 1;
	$language = empty($_REQUEST['language']) ? array_rand(array_flip($languages), 1) : $_REQUEST['language'];
	$niche_str = empty($_REQUEST['Niche']) ? implode(", ", (array) array_rand(array_flip($niche), rand(1, 4))) : $_REQUEST['Niche'];
	$DomainName = empty($_REQUEST['DomainName']) ? array_rand(array_flip($domains), 1) : $_REQUEST['DomainName'];
	$results[] = [
		"DomainName" => "{$id} {$DomainName}",
		"Language" => $language,
		"IndexedPages" => rand(10, 1000),
		"DR" => rand(10, 1000),
		"DA" => rand(10, 1000),
		"TF" => rand(10, 1000),
		"Niche" => $niche_str,
		"Traffic" => rand(10, 1000) . "K",
		"Price" => "€" . rand(50, 200),
	];
}

$respose = [
	"count" => $count,
	"results" => $results,
	"r" => $_REQUEST
];

echo json_encode($respose);