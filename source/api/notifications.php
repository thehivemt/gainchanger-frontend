<?php

$count = 50;
$limit = empty($_REQUEST['limit']) ? 10 : $_REQUEST['limit'];
$offset = empty($_REQUEST['offset']) ? 0 : $_REQUEST['offset'];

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

$results = [];

for ($i = 0; $i < $limit; $i++) {

	$id = $offset + $i + 1;

	$domain = empty($_REQUEST['DomainName']) ? array_rand(array_flip($domains), 1) : $_REQUEST['DomainName'];

	$results[] = [
		"ID" => $id,
		"Title" => "Article on domain {$domain} has been published",
		"Content" => "asdasdasdasd",
		"Date" => date("d/m/y", strtotime("Today - {$id} days"))
	];
}

if (!empty($_REQUEST['order'])) {
	$keys = array_column($results, $_REQUEST['order']);
	$dir = !empty($_REQUEST['dir']) && $_REQUEST['dir'] == 'asc' ? SORT_ASC : SORT_DESC;
	array_multisort($keys, $dir, $results);
}

$respose = [
	"count" => $count,
	"results" => $results,
];

echo json_encode($respose);