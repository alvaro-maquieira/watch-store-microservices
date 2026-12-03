const Reloj = require('../../gestion_articulos/modelos/Reloj');
const Compra = require('../modelos/Compra');

let idUsuario;

exports.consultarRelojes = async(req,res)=>{
    try {
        var relojes = null;
        switch(req.query.Caracteristica){
            case 'ID':
                relojes = await Reloj.find({_id:req.query.Busqueda});
                break;
            case 'Marca':
                relojes = await Reloj.find({Marca:req.query.Busqueda});
                break;
            case 'Modelo':
                relojes = await Reloj.find({Modelo:req.query.Busqueda});
                break;
            case 'Mecanismo':
                relojes = await Reloj.find({Mecanismo:req.query.Busqueda});
                break;
            case 'Resistencia al agua':
                if(req.query.Busqueda === 'Si'||req.query.Busqueda === 'si') relojes = await Reloj.find({Resistencia_al_agua:true});
                else relojes = await Reloj.find({Resistencia_al_agua:false});
                break;
            case 'Descripcion':
                relojes = await Reloj.find({Descripcion:req.query.Busqueda});
                break;
            case 'Cantidad':
                relojes = await Reloj.find({Cantidad:req.query.Busqueda});
                break;
            case 'Precio':
                relojes = await Reloj.find({Precio:req.query.Busqueda});
                break;
            default:
                relojes = await Reloj.find();
                break;
        }
        res.json(relojes);
    } catch (error) {
        console.log(error);
        res.status(500).send('Error');
    }
}

exports.consultarReloj = async(req,res)=>{
    try {
        let reloj = await Reloj.findById(req.params.id);
        res.json(reloj);
    } catch (error) {
        console.log(error);
        res.status(500).send('Error');
    }
}

exports.modificarReloj = async(req,res)=>{
    try {
        const {Marca,Modelo,Mecanismo,Resistencia_al_agua,Descripcion,Cantidad,Precio} = req.body;
        let reloj = await Reloj.findById(req.params.id);
        reloj.Marca = Marca;
        reloj.Modelo = Modelo;
        reloj.Mecanismo = Mecanismo;
        reloj.Resistencia_al_agua = Resistencia_al_agua;
        reloj.Descripcion = Descripcion;
        reloj.Cantidad = Cantidad;
        reloj.Precio = Precio;
        reloj = await Reloj.findOneAndUpdate({_id: req.params.id},reloj,{new:true});
        res.json(reloj);
    } catch (error) {
        console.log(error);
        res.status(500).send('Error');
    }
}

exports.crearCompra = async(req,res)=>{
    try {
        let compra;
        compra = new Compra(req.body);
        await compra.save();
        res.send(compra);
    } catch (error) {
        console.log(error);
        res.status(500).send('Error');
    }
}

exports.consultarCompras = async(req,res)=>{
    try {
        var compras = null;
        switch(req.query.Caracteristica){
            case 'ID de Compra':
                if(idUsuario!=='Mostrar todas las compras') compras = await Compra.find({_id:req.query.Busqueda,ID_Cliente:idUsuario});
                else compras = await Compra.find({_id:req.query.Busqueda});
                break;
            case 'ID de Articulo':
                if(idUsuario!=='Mostrar todas las compras') compras = await Compra.find({ID_Articulo:req.query.Busqueda,ID_Cliente:idUsuario});
                else compras = await Compra.find({ID_Articulo:req.query.Busqueda});
                break;
            case 'ID de Cliente inicial':
                idUsuario = req.query.Busqueda;
                compras = await Compra.find({ID_Cliente:req.query.Busqueda});
                break;
            case 'ID de Cliente':
                compras = await Compra.find({ID_Cliente:req.query.Busqueda});
                break;
            case 'Cantidad':
                if(idUsuario!=='Mostrar todas las compras') compras = await Compra.find({Cantidad:req.query.Busqueda,ID_Cliente:idUsuario});
                else compras = await Compra.find({Cantidad:req.query.Busqueda});
                break;
            case 'Existencias':
                if(idUsuario!=='Mostrar todas las compras') compras = await Compra.find({Existencias:req.query.Busqueda,ID_Cliente:idUsuario});
                else compras = await Compra.find({Existencias:req.query.Busqueda});
                break;
            case 'Nombre del comprador':
                if(idUsuario!=='Mostrar todas las compras') compras = await Compra.find({Nombre_comprador:req.query.Busqueda,ID_Cliente:idUsuario});
                else compras = await Compra.find({Nombre_comprador:req.query.Busqueda});
                break;
            case 'Direccion de envio':
                if(idUsuario!=='Mostrar todas las compras') compras = await Compra.find({Direccion_envio:req.query.Busqueda,ID_Cliente:idUsuario});
                else compras = await Compra.find({Direccion_envio:req.query.Busqueda});
                break;
            default:
                idUsuario = req.query.Busqueda;
                compras = await Compra.find();
                break;
        }
        res.json(compras);
    } catch (error) {
        console.log(error);
        res.status(500).send('Error');
    }
}

exports.modificarCompra =  async(req,res)=>{
    try {
        const {ID_Articulo,ID_Cliente,Cantidad,Existencias,Nombre_comprador,Direccion_envio} = req.body;
        let compra = await Compra.findById(req.params.id);
        compra.ID_Articulo = ID_Articulo;
        compra.ID_Cliente = ID_Cliente;
        compra.Cantidad = Cantidad;
        compra.Existencias = Existencias;
        compra.Nombre_comprador = Nombre_comprador;
        compra.Direccion_envio = Direccion_envio;
        compra = await Compra.findOneAndUpdate({_id: req.params.id},compra,{new:true});
        res.json(compra);
    } catch (error) {
        console.log(error);
        res.status(500).send('Error');
    }
}

exports.consultarCompra = async(req,res)=>{
    try {
        let compra = await Compra.findById(req.params.id);
        res.json(compra);
    } catch (error) {
        console.log(error);
        res.status(500).send('Error');
    }
}

exports.eliminarCompra = async(req,res)=>{
    try {
        await Compra.findOneAndDelete({_id: req.params.id});
        res.json({msg:'Compra eliminada'});
    } catch (error) {
        console.log(error);
        res.status(500).send('Error');
    }
}