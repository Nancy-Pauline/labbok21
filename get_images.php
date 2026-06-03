<?php

header("Content-Type: application/xml");  // tell browser we're sending XML
header("Access-Control-Allow-Origin: *"); // allow local requests

// Read the XML file from the server
$xmlFile = "images.xml";

if (file_exists($xmlFile)) {
    // Load and parse the XML
    $xml = simplexml_load_file($xmlFile);

    if ($xml === false) {
        // If XML is broken, return an error
        http_response_code(500);
        echo "<error>Failed to parse XML file</error>";
        exit;
    }

    // Send the raw XML content back to the browser
    echo file_get_contents($xmlFile);

} else {
    // File not found
    http_response_code(404);
    echo "<error>images.xml not found</error>";
}
?>