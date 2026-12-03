export class Reloj{
    _id?: string;
    Marca: string;
    Modelo: string;
    Mecanismo: string;
    Resistencia_al_agua: boolean;
    Descripcion: string;
    Cantidad: number;
    Precio: number;

    constructor(_id: string,Marca: string,Modelo: string,Mecanismo:string,Resistencia_al_agua: boolean,Descripcion: string,Cantidad: number,Precio:number){
        this._id = _id;
        this.Marca = Marca;
        this.Modelo = Modelo;
        this.Mecanismo = Mecanismo;
        this.Resistencia_al_agua = Resistencia_al_agua;
        this.Descripcion = Descripcion;
        this.Cantidad = Cantidad;
        this.Precio = Precio;
    }
}