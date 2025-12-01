import { Administracao } from "../models/Administracao.js";

const criarAdmin = async(req,res) =>{
    try{
        const {nome, email} = req.body;
        if(!nome, !email){
            return res.status(400).send({mensagem:"Nome e e-mail são obrigatorios."})
        }
        const adminCriado = await Administracao.create({nome, email});
       return res.status(201).send({mensagem:'Administrador cadastrado com sucesso!', admin: adminCriado})
    } catch(error){
        if(error.name === 'SequelizeUniqueConstraintError'){
            return res.status(409).send({mensagem: 'Este email já está cadastrado'})
        }
        console.error(error);
       return res.status(500).send({mensagem: 'Erro interno  ao cadastrar administrador.'})
    }
};
const listarAdmins = async(req, res) =>{
    try{
        const admins = await Administracao.findAll({attributes: ['id_adm', 'nome', 'email', 'status']})
    return res.status(200).send(admins)   
    }catch(error){
        console.error(error)
       return res.status(500).send({mensagem:'Erro interno ao listar administradores.'})
    }
};
export {criarAdmin, listarAdmins}