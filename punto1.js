class Restaurante {
    constructor(nombre, categoria, calificacion) {
        this.nombre = nombre;
        this.categoria = categoria;
        this.calificacion = calificacion;

    }

    describir() {
        return `Restaurante: ${this.nombre} -- ${this.categoria} (${this.calificacion})`
    }

    estaBienCalificado() {
        return `Bien calificado: ${this.calificacion >= 3.0}`

    }
}

const rest1 = new Restaurante("Tierra querida", "Hamburguesas", 4.2)
const rest2 = new Restaurante("Papas del barrio", "Salchipapas", 2.2)
console.log(rest1.describir())
console.log(rest1.estaBienCalificado())
console.log("_________________________________")
console.log(rest2.describir())
console.log(rest2.estaBienCalificado())