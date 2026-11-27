
const test = require('node:test');
const assert = require('node:assert/strict');
const { sumar, restar } = require('./calculadora');

test('Sumar dos numeros', () => {
    assert.equal(sumar(5, 3), 8);
});

test('Restar dos numeros', () => {
    assert.equal(restar(10, 4), 6);
});

test('Sumar numeros negativos', () => {
    assert.equal(sumar(-2, -3), -5);
});
