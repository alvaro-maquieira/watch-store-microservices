export class Compra{
    _id?: string;
    ID_Articulo: string;
    ID_Cliente: string;
    Cantidad: number;
    Existencias: boolean;
    Nombre_comprador: string;
    Direccion_envio: string;

    constructor(_id: string,ID_Articulo: string,ID_Cliente: string,Cantidad: number,Existencias: boolean,Nombre_comprador: string,Direccion_envio: string){
        this._id=_id;
        this.ID_Articulo = ID_Articulo;
        this.ID_Cliente = ID_Cliente;
        this.Cantidad = Cantidad;
        this.Existencias = Existencias;
        this.Nombre_comprador = Nombre_comprador;
        this.Direccion_envio = Direccion_envio;
    }
}