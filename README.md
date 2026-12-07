# DeltaX-MarketAccess
Inteligencia de mercados agrícolas que identifica productores, cooperativas, compradores, precios, demanda, cadenas de distribución y compras institucionales. Analiza oportunidades comerciales, acceso a mercados y circulación del dinero en las comunidades.

## Aplicación

Desde este directorio ejecuta `python3 -m http.server 8150` y abre `http://localhost:8150`. Selecciona el país y carga un CSV UTF-8 con los encabezados `comprador,producto,precio_kg,volumen_kg,costo_entrega`. Los archivos se procesan en el navegador.

La ficha JSON de trazabilidad registra país, referencia y fecha de fuente declaradas, conteos y huellas SHA-256 del archivo de entrada y del CSV exportado. La ficha se genera localmente en HTTPS o localhost. Conserva ambos archivos junto con la ficha para verificar el análisis.

## Precios publicados WFP/HDX

La interfaz consulta metadatos públicos de paquetes nacionales CKAN WFP Food Prices, localiza recursos CSV y permite consultar un recurso de hasta 25 MB, conservando mercado, producto, fecha, unidad, moneda, tipo y calificación del precio. Exporta resultados con referencia del recurso. No mezcla precios de distintas unidades o monedas ni los presenta como ventas o precios de compra garantizados. No se ha confirmado disponibilidad de los paquetes en los tres países ni conectividad CORS. Si la fuente no responde, se informa error sin rellenar datos. Fuente: https://hdx-hapi.readthedocs.io/en/latest/data_usage_guides/food_security_nutrition_and_poverty/. Pruebas controladas: `node --test tests/hdx-prices.test.mjs`. Pendiente ejecutar pruebas y verificar recursos reales.
