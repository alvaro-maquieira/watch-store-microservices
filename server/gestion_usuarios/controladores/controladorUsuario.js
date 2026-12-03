const Usuario = require('../modelos/Usuario');

exports.crearUsuario=async(req,res)=>{
    try {
        let usuario;
        usuario = new Usuario(req.body);
        await usuario.save();
        res.send(usuario);
    } catch (error) {
        console.log(error);
        res.status(500).send('Error');
    }
}

exports.consultarUsuarios = async(req,res)=>{
    try {
        var usuarios = null;
        if(req.query.Caracteristica==='ID') usuarios = await Usuario.find({_id:req.query.Busqueda});
        else if(req.query.Caracteristica==='Rol') usuarios = await Usuario.find({Rol:req.query.Busqueda});
        else usuarios = await Usuario.find();
        res.json(usuarios);
    } catch (error) {
        console.log(error);
        res.status(500).send('Error');
    }
}

exports.modificarUsuario = async(req,res)=>{
    try {
        const {Rol} = req.body;
        let usuario = await Usuario.findById(req.params.id);
        usuario.Rol = Rol;
        usuario = await Usuario.findOneAndUpdate({_id: req.params.id},usuario,{new:true});
        res.json(usuario);
    } catch (error) {
        console.log(error);
        res.status(500).send('Error');
    }
}

exports.consultarRol = async(req,res)=>{
    try {
        let usuario = await Usuario.findById(req.params.id);
        res.json(usuario.Rol);
    } catch (error) {
        console.log(error);
        res.json('Error');
    }
}

exports.eliminarUsuario = async(req,res)=>{
    try {
        await Usuario.findOneAndDelete({_id: req.params.id});
        res.json({msg:'Usuario eliminado'});
    } catch (error) {
        console.log(error);
        res.status(500).send('Error');
    }
}