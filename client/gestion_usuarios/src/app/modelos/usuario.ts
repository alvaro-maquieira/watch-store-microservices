export class Usuario{
    _id?: string;
    Rol: string;

    constructor(_id: string,Rol: string){
        this._id = _id;
        this.Rol = Rol;
    }
}