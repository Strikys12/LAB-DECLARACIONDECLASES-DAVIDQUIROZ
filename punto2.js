class Pelicula {
    constructor(titulo, duracion) {
        this.duracion = duracion;
        this.titulo = titulo;
        this.precioBase = 15000;
    }

    precioBoleta() {
        return `Precio boleta:${this.precioBase}`
    }

    ficha() {
        return `Titulo:${this.titulo}\nDuración:${this.duracion} minutos\n${this.precioBoleta()}`
    }
}



class PeliculaVIP extends Pelicula {
    constructor(titulo, duracion, incluyeComida) {
        super(titulo, duracion)
        this.incluyeComida = incluyeComida;

    }

    precioBoleta() {
        const precioNormal = this.precioBase;
        const costoComida = this.incluyeComida ? 1800 : 0;

        return `Precio Boleta:${precioNormal + 25000 + costoComida}`
    }
}

const pel1 = new Pelicula("Titanic", 120)
const pelVip1 = new PeliculaVIP("El hombre araña", 120, true)

console.log(pel1.ficha())
console.log("_____________________________")
console.log(pelVip1.ficha())

