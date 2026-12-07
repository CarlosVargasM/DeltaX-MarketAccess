# DeltaX-MarketAccess
Inteligencia de mercados agrícolas que identifica productores, cooperativas, compradores, precios, demanda, cadenas de distribución y compras institucionales. Analiza oportunidades comerciales, acceso a mercados y circulación del dinero en las comunidades.

## Aplicación

Desde este directorio ejecuta `python3 -m http.server 8150` y abre `http://localhost:8150`. Selecciona el país y carga un CSV UTF-8 con los encabezados `comprador,producto,precio_kg,volumen_kg,costo_entrega`. Los archivos se procesan en el navegador.

La ficha JSON de trazabilidad registra país, referencia y fecha de fuente declaradas, conteos y huellas SHA-256 del archivo de entrada y del CSV exportado. La ficha se genera localmente en HTTPS o localhost. Conserva ambos archivos junto con la ficha para verificar el análisis.
