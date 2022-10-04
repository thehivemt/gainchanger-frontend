<?php

$id = str_pad($_GET['id'],4,'0',STR_PAD_LEFT);
$limit = rand(2, 7);
$comments = [
	'Order Submitted',
	'Content completed. Pending Approval.',
	'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
	'Labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
	'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
	'Ullamco laboris nisi ut aliquip ex ea commodo consequat.',
	'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
];

$entries = [];

for ($i = 0; $i < $limit; $i++) {
	$c = $i+1;
	$entries[] = [
		"username" => 'user_' . rand(1000, 2000),
		"avatar" => "https://secure.gravatar.com/avatar/a0d3d7f89db3a5efaa2f05d7f671e015?s=96&d=mm&r=g",
		"comment" => $comments[$i],
		"filename" => "{$orderID}-00{$c}.docx",
		"date" => 'September 22, 2022',
	];
}

$respose = [
	"title" => "Order {$id}",
	"status" => "amber:Pending User Approval",
	"entries" => $entries,
];

echo json_encode($respose);