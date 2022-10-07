<?php

$from = rand(50, 100);
$to = $from + rand(100, 200);

echo json_encode(
	[
		"value" => "€{$from} – €{$to}",
	]
);