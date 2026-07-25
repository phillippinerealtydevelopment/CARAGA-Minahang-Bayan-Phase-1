var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_CARAGAMinahangBayanPhase1_1 = new ol.format.GeoJSON();
var features_CARAGAMinahangBayanPhase1_1 = format_CARAGAMinahangBayanPhase1_1.readFeatures(json_CARAGAMinahangBayanPhase1_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CARAGAMinahangBayanPhase1_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CARAGAMinahangBayanPhase1_1.addFeatures(features_CARAGAMinahangBayanPhase1_1);
var lyr_CARAGAMinahangBayanPhase1_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CARAGAMinahangBayanPhase1_1, 
                style: style_CARAGAMinahangBayanPhase1_1,
                popuplayertitle: 'CARAGA Minahang Bayan Phase - 1',
                interactive: true,
                title: '<img src="styles/legend/CARAGAMinahangBayanPhase1_1.png" /> CARAGA Minahang Bayan Phase - 1'
            });
var format_SSMCs_2 = new ol.format.GeoJSON();
var features_SSMCs_2 = format_SSMCs_2.readFeatures(json_SSMCs_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SSMCs_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SSMCs_2.addFeatures(features_SSMCs_2);
var lyr_SSMCs_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SSMCs_2, 
                style: style_SSMCs_2,
                popuplayertitle: 'SSMC\'s',
                interactive: true,
                title: '<img src="styles/legend/SSMCs_2.png" /> SSMC\'s'
            });
var format_Corner_3 = new ol.format.GeoJSON();
var features_Corner_3 = format_Corner_3.readFeatures(json_Corner_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Corner_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Corner_3.addFeatures(features_Corner_3);
var lyr_Corner_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Corner_3, 
                style: style_Corner_3,
                popuplayertitle: 'Corner',
                interactive: true,
                title: '<img src="styles/legend/Corner_3.png" /> Corner'
            });

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_CARAGAMinahangBayanPhase1_1.setVisible(true);lyr_SSMCs_2.setVisible(true);lyr_Corner_3.setVisible(true);
var layersList = [lyr_GoogleSatelliteHybrid_0,lyr_CARAGAMinahangBayanPhase1_1,lyr_SSMCs_2,lyr_Corner_3];
lyr_CARAGAMinahangBayanPhase1_1.set('fieldAliases', {'Block': 'Block', });
lyr_SSMCs_2.set('fieldAliases', {'Area': 'Area', 'Lot': 'Lot', });
lyr_Corner_3.set('fieldAliases', {'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Corner': 'Corner', });
lyr_CARAGAMinahangBayanPhase1_1.set('fieldImages', {'Block': 'TextEdit', });
lyr_SSMCs_2.set('fieldImages', {'Area': 'TextEdit', 'Lot': 'Range', });
lyr_Corner_3.set('fieldImages', {'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Corner': 'TextEdit', });
lyr_CARAGAMinahangBayanPhase1_1.set('fieldLabels', {'Block': 'no label', });
lyr_SSMCs_2.set('fieldLabels', {'Area': 'no label', 'Lot': 'inline label - visible with data', });
lyr_Corner_3.set('fieldLabels', {'Latitude': 'inline label - visible with data', 'Longitude': 'inline label - visible with data', 'Corner': 'inline label - visible with data', });
lyr_Corner_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});