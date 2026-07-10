class UsuarioNequi {
    constructor(nombre, saldo) {
        this.nombre = nombre;
        this.saldo = saldo;
    }
    enviar(monto) {
        if (monto > this.saldo) {
            return "Saldo insuficiente"
        } else {
            const nuevoSaldo = this.saldo - monto;
            this.saldo = nuevoSaldo;
            return `Énviado con exito!\nSaldo actual:${this.saldo}`
        }
    }
}

class ComercioNequi extends UsuarioNequi {
    constructor(nombre, saldo, comision) {
        super(nombre, saldo)
        this.comision = comision;
    }

    enviar(monto) {
        const valorComision = (monto * this.comision) / 100
        const total = monto + valorComision
        return super.enviar(total)
    }
}

const user1 = new UsuarioNequi("David Quiroz", 50000)
const comercio1 = new ComercioNequi("Papeleria Primax", 2000000, 3)
console.log(user1.enviar(20000))
console.log("_________________________________")
console.log(comercio1.enviar(1000000))


