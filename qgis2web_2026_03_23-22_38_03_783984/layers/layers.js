var wms_layers = [];


        var lyr_WazeWorld_0 = new ol.layer.Tile({
            'title': 'Waze (World)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://worldtiles3.waze.com/tiles/{z}/{x}/{y}.png'
            })
        });
var format_testQGISlocationsSheet1_1 = new ol.format.GeoJSON();
var features_testQGISlocationsSheet1_1 = format_testQGISlocationsSheet1_1.readFeatures(json_testQGISlocationsSheet1_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_testQGISlocationsSheet1_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_testQGISlocationsSheet1_1.addFeatures(features_testQGISlocationsSheet1_1);
var lyr_testQGISlocationsSheet1_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_testQGISlocationsSheet1_1, 
                style: style_testQGISlocationsSheet1_1,
                popuplayertitle: 'test QGIS locations - Sheet1',
                interactive: true,
    title: 'test QGIS locations - Sheet1<br />\
    <img src="styles/legend/testQGISlocationsSheet1_1_0.png" /> Notre Dame Regional Secondary<br />\
    <img src="styles/legend/testQGISlocationsSheet1_1_1.png" /> St. Thomas More Collegiate<br />' });

lyr_WazeWorld_0.setVisible(true);lyr_testQGISlocationsSheet1_1.setVisible(true);
var layersList = [lyr_WazeWorld_0,lyr_testQGISlocationsSheet1_1];
lyr_testQGISlocationsSheet1_1.set('fieldAliases', {'latitude': 'latitude', 'longitude': 'longitude', 'name': 'name', 'address': 'address', 'description': 'description', });
lyr_testQGISlocationsSheet1_1.set('fieldImages', {'latitude': 'TextEdit', 'longitude': 'TextEdit', 'name': 'TextEdit', 'address': 'TextEdit', 'description': 'TextEdit', });
lyr_testQGISlocationsSheet1_1.set('fieldLabels', {'latitude': 'hidden field', 'longitude': 'hidden field', 'name': 'header label - always visible', 'address': 'inline label - visible with data', 'description': 'inline label - visible with data', });
lyr_testQGISlocationsSheet1_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});