const unidades = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'];

const decenas = ['', '', 'veinte', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];

const especiales = [
    'diez', 'once', 'doce', 'trece', 'catorce', 'quince',
    'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve'
];

const centenas = [
    '', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos',
    'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'
];


function convertirGrupo(n) {
    if (n === 0) return '';

    if (n < 10) return unidades[n];

    if (n < 20) return especiales[n - 10];

    if (n < 100) {
        const dec = Math.floor(n / 10);
        const uni = n % 10;

        if (uni === 0) return decenas[dec];

        if (dec === 2) return 'veinti' + unidades[uni];

        return decenas[dec] + ' y ' + unidades[uni];
    }

    const cent = Math.floor(n / 100);
    const resto = n % 100;

    if (n === 100) return 'cien';

    let resultado = centenas[cent];

    if (resto > 0) {
        resultado += ' ' + convertirGrupo(resto);
    }

    return resultado;
}


export function numeroALetras(num) {
    if (isNaN(num)) {
        return 'Error: No es un número válido';
    }

    if (num === 0) return 'cero';

    if (num < 0 || num > 1000) {
        return 'Número fuera de rango (1-1000)';
    }

    if (num === 1000) return 'mil';

    if (num < 1000) {
        return convertirGrupo(num);
    }

    return '';
}

export function validarRango(num) {
    return !isNaN(num) && num >= 1 && num <= 1000;
}

export default numeroALetras;
