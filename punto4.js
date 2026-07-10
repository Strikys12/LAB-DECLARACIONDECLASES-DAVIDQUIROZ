class Vehiculo {
    constructor(placa, pasajeros) {
        this.placa = placa;
        this.pasajeros = pasajeros
        this.tarifaBase = 4000
    }

    tarifa() {
        return `Tarifa Base:${this.tarifaBase}`
    }

    reporte() {
        return `Placa:${this.placa}\nPasajeros:${this.pasajeros}\n${this.tarifa()}`
    }
}

class Alimentador extends Vehiculo {
    constructor(placa, pasajeros) {
        super(placa, pasajeros)
    }

    tarifa() {
        return "Tarifa: 0"
    }
}

class BusDual extends Vehiculo {
    constructor(placa, pasajeros, esElectrico) {
        super(placa, pasajeros)
        this.esElectrico = esElectrico
    }

    tarifa() {
        const nuevaTarifa = this.esElectrico ? 2500 : 3200
        return `Tarifa Base:${nuevaTarifa}`
    }
}

const flota = [new Vehiculo("ZWK-12F", 5),
new Alimentador("BGH-11K", 30),
new BusDual("ZKK-156", 55, true)]


//LO HICE CON DIFERENTES FOR PARA PRACTICARLO CADA UNO


// for (const vehiculo of flota) {
//     console.log(vehiculo.reporte());
//     console.log("___________________")
// }

// for (let i = 0; i < flota.length; i++) {
//     console.log(flota[i].reporte());
//     console.log("___________________")
// }

flota.forEach(vehiculo => {
    console.log(vehiculo.reporte());
    console.log("________________");
})