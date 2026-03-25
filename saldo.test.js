const verificarSaldo = require('./saldo');

test("saldo positivo", () => {
  expect(verificarSaldo(100)).toBe("Saldo positivo");
});

test("saldo zerado", () => {
  expect(verificarSaldo(0)).toBe("Saldo zerado");
});

test("saldo negativo", () => {
  expect(verificarSaldo(-50)).toBe("Saldo negativo");
});