import { number, label } from './csv.mjs';

export function analyze(input) {
    const groups = new Map();
    input.forEach((row, i) => {
        const buyer = label(row, 'comprador', i);
        const product = label(row, 'producto', i);
        const price = number(row, 'precio_kg', i);
        const volume = number(row, 'volumen_kg', i, { min: Number.EPSILON });
        const delivery = number(row, 'costo_entrega', i);
        const net = price * volume - delivery;
        const key = JSON.stringify([product.toLocaleLowerCase('es'), volume]);
        const offers = groups.get(key) ?? [];
        offers.push([product, volume, buyer, price, delivery, net, net / volume]);
        groups.set(key, offers);
    });
    return {
        columns: ['Producto', 'Kilogramos', 'Comprador', 'Precio por kg', 'Entrega', 'Ingreso neto', 'Ingreso neto por kg'],
        rows: [...groups.values()].flatMap(rows => rows.sort((a, b) => b[5] - a[5])),
        summary: input.length + ' ofertas · ' + groups.size + ' grupos comparables por producto y volumen',
    };
}
