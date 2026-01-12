var wms_layers = [];

var format_DesaIndonesia_0 = new ol.format.GeoJSON();
var features_DesaIndonesia_0 = format_DesaIndonesia_0.readFeatures(json_DesaIndonesia_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaIndonesia_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaIndonesia_0.addFeatures(features_DesaIndonesia_0);
var lyr_DesaIndonesia_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaIndonesia_0, 
                style: style_DesaIndonesia_0,
                popuplayertitle: 'Desa Indonesia',
                interactive: true,
                title: '<img src="styles/legend/DesaIndonesia_0.png" /> Desa Indonesia'
            });
var format_jalandesadendengluar_1 = new ol.format.GeoJSON();
var features_jalandesadendengluar_1 = format_jalandesadendengluar_1.readFeatures(json_jalandesadendengluar_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalandesadendengluar_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalandesadendengluar_1.addFeatures(features_jalandesadendengluar_1);
var lyr_jalandesadendengluar_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalandesadendengluar_1, 
                style: style_jalandesadendengluar_1,
                popuplayertitle: 'jalan desa dendeng luar',
                interactive: true,
                title: '<img src="styles/legend/jalandesadendengluar_1.png" /> jalan desa dendeng luar'
            });
var format_bangunandidesadendengluar_2 = new ol.format.GeoJSON();
var features_bangunandidesadendengluar_2 = format_bangunandidesadendengluar_2.readFeatures(json_bangunandidesadendengluar_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bangunandidesadendengluar_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bangunandidesadendengluar_2.addFeatures(features_bangunandidesadendengluar_2);
var lyr_bangunandidesadendengluar_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bangunandidesadendengluar_2, 
                style: style_bangunandidesadendengluar_2,
                popuplayertitle: 'bangunan di desa dendeng luar',
                interactive: true,
                title: '<img src="styles/legend/bangunandidesadendengluar_2.png" /> bangunan di desa dendeng luar'
            });

lyr_DesaIndonesia_0.setVisible(true);lyr_jalandesadendengluar_1.setVisible(true);lyr_bangunandidesadendengluar_2.setVisible(true);
var layersList = [lyr_DesaIndonesia_0,lyr_jalandesadendengluar_1,lyr_bangunandidesadendengluar_2];
lyr_DesaIndonesia_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KD_PROV': 'KD_PROV', 'KD_KABKOTA': 'KD_KABKOTA', 'KD_KEC': 'KD_KEC', 'KD_DESA': 'KD_DESA', 'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', 'LUAS_DESA': 'LUAS_DESA', });
lyr_jalandesadendengluar_1.set('fieldAliases', {'id': 'id', 'nama_jln': 'nama_jln', 'jenis_jln': 'jenis_jln', });
lyr_bangunandidesadendengluar_2.set('fieldAliases', {'id': 'id', 'nama_bgn': 'nama_bgn', 'foto': 'foto', });
lyr_DesaIndonesia_0.set('fieldImages', {'OBJECTID': 'TextEdit', 'KD_PROV': 'TextEdit', 'KD_KABKOTA': 'TextEdit', 'KD_KEC': 'TextEdit', 'KD_DESA': 'TextEdit', 'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', 'LUAS_DESA': 'TextEdit', });
lyr_jalandesadendengluar_1.set('fieldImages', {'id': 'TextEdit', 'nama_jln': 'TextEdit', 'jenis_jln': 'TextEdit', });
lyr_bangunandidesadendengluar_2.set('fieldImages', {'id': 'TextEdit', 'nama_bgn': 'TextEdit', 'foto': 'ExternalResource', });
lyr_DesaIndonesia_0.set('fieldLabels', {'OBJECTID': 'no label', 'KD_PROV': 'no label', 'KD_KABKOTA': 'no label', 'KD_KEC': 'no label', 'KD_DESA': 'no label', 'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', 'LUAS_DESA': 'no label', });
lyr_jalandesadendengluar_1.set('fieldLabels', {'id': 'no label', 'nama_jln': 'no label', 'jenis_jln': 'no label', });
lyr_bangunandidesadendengluar_2.set('fieldLabels', {'id': 'no label', 'nama_bgn': 'no label', 'foto': 'no label', });
lyr_bangunandidesadendengluar_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});