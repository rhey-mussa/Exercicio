function verificarSaldo(saldo) {
  if (saldo > 0) {
    return "Saldo positivo";
  } else if (saldo == 0) {
    return "Saldo zerado";
  } else {
    return "Saldo negativo";
  }
}
module.exports = verificarSaldo;