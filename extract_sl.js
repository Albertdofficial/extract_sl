// Load country boundaries dataset
var countries = ee.FeatureCollection("FAO/GAUL_SIMPLIFIED_500m/2015/level0");

// Extract Sierra Leone
var sierraLeone = countries.filter(ee.Filter.eq("ADM0_NAME", "Sierra Leone"));

// Add and zoom to Sierra Leone
//Map.addLayer(sierraLeone, {}, "Sierra Leone");
Map.centerObject(sierraLeone);

//print("Sierra Leone FeatureCollection:", sierraLeone);

// Define visualization parameters for feature
var slVis = sierraLeone.style({color: "FF4500", width: 1, fillColor: "FFFFFF00"})

// Add styled feature to map
Map.addLayer(slVis, null, "Sierra Leone")

// Define visualization parameters for feature
var pasVis = pas.style({color: "006400", width: 1, fillColor: "FFFFFF00"})

// Add styled feature to map
Map.addLayer(pasVis, null, "Protected areas")
