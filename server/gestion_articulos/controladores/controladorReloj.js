const Reloj = require('../modelos/Reloj');

exports.crearReloj=async(req,res)=>{
    try {
        let reloj;
        reloj = new Reloj(req.body);
        await reloj.save();
        res.send(reloj);
    } catch (error) {
        console.log(error);
        res.status(500).send('Error');
    }
}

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

exports.consultarReloj = async(req,res)=>{
    try {
        let reloj = await Reloj.findById(req.params.id);
        res.json(reloj);
    } catch (error) {
        console.log(error);
        res.status(500).send('Error');
    }
}

exports.eliminarReloj = async(req,res)=>{
    try {
        await Reloj.findOneAndDelete({_id: req.params.id});
        res.json({msg:'Reloj eliminado'});
    } catch (error) {
        console.log(error);
        res.status(500).send('Error');
    }
}