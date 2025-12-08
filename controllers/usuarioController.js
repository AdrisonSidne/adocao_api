
import { Usuario } from '../models/Usuario.js';
import { Contato } from '../models/Contato.js';
import { Endereco } from '../models/Endereco.js';
import { Administracao } from '../models/Administracao.js';
import { conexao } from '../database.js';

const criarUsuarioCompleto = async (req, res) => {
    const {
        nome_completo, cpf,dt_cadastro, email,
        rua, numero, bairro, cidade, estado, cep,
        tel_principal
    } = req.body;

if (!nome_completo || !cpf || !dt_cadastro || !email || !rua || !numero || !bairro || !cidade || !estado || !cep || !tel_principal) {
        return res.status(400).send({ mensagem: 'Dados incompletos: nome_completo, cpf, email, contato e endereco são obrigatórios.' });
    }


    const t = await conexao.transaction();
    try {

        const novoUsuario = await Usuario.create({
            nome_completo,
            cpf,
        }, { transaction: t });

        const novoContato = await Contato.create({ id_usuario: novoUsuario.id_usuario, dt_cadastro, email, tel_principal }, { transaction: t });
        const novoEndereco = await Endereco.create({ rua, numero, bairro, cidade, estado, cep, id_usuario: novoUsuario.id_usuario }, { transaction: t });

        Usuario.update(
            { id_contato: novoContato.id_contato, id_endereco: novoEndereco.id_endereco },
            { where: { id_usuario: novoUsuario.id_usuario }, transaction: t }
        );

        await t.commit();

       return res.status(201).send({ mensagem: 'Usuário, Contato e Endereço cadastrados com sucesso!', usuario: novoUsuario });

    } catch (error) {
        await t.rollback();
        console.error("Erro ao criar usuário completo:", error);

        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).send({ mensagem: 'CPF ou Email já cadastrados.' });
        }

       return res.status(500).send({ mensagem: 'Ocorreu um erro interno ao cadastrar o usuário. Dados do banco desfeitos.' });
    }
};

const listarUsuarios = async (req, res) => {
    try {
        const usuarios = await Usuario.findAll({
            include: [
                { model: Contato, attributes: { exclude: ['id_contato', 'id_usuario'] } },
                { model: Endereco, attributes: { exclude: ['id_endereco', 'id_usuario'] } },
            ]
        });
       return res.status(200).send(usuarios);
    } catch (error) {
        console.error(error);
       return res.status(500).send({ mensagem: 'Erro interno ao listar usuários.' });
    }
};

const buscarUsuarioPorId = async (req, res) => {
    try {
        const { id_usuario } = req.params;
        const usuario = await Usuario.findByPk(id_usuario, {
            include: [
                { model: Contato, attributes: { exclude: ['id_contato', 'id_usuario'] } },
                { model: Endereco, attributes: { exclude: ['id_endereco', 'id_usuario'] } }
            ]
        });

        if (!usuario) {
            return res.status(404).send({ mensagem: "Usuário não encontrado." });
        }
       return res.status(200).send(usuario);
    } catch (error) {
        console.error(error);
       return res.status(500).send({ mensagem: 'Erro interno ao buscar usuário.' });
    }
};

const criarSolicitacaoAdocao = async (req, res) => {
    const { id_animal, email_usuario, observacoes } = req.body; // Recebe o email em vez do id

    if (!id_animal || !email_usuario) {
        return res.status(400).send({ mensagem: "ID do animal e Email do adotante são obrigatórios." });
    }
    
    try {
        // 1. Verificar se o Animal existe e está disponível
        const animal = await Animais.findByPk(id_animal);
        if (!animal) {
            return res.status(404).send({ mensagem: "Animal não encontrado." });
        }
        if (animal.status_adocao !== 'Disponível') {
            return res.status(400).send({ mensagem: `O animal ${animal.nome} não está disponível para adoção. Status atual: ${animal.status_adocao}.` });
        }

        // 2. Buscar o ID do Usuário pelo Email
        const usuario = await Usuario.findOne({
            where: { email: email_usuario }
        });

        if (!usuario) {
            // Sugere que o usuário se cadastre
            return res.status(404).send({ 
                mensagem: "Usuário não encontrado. Por favor, cadastre-se primeiro na página de Cadastro de Adotante." 
            });
        }
        
        const id_usuario = usuario.id_usuario; // ID encontrado!

        // 3. Criar o Registro de Adoção
        const novaSolicitacao = await Adocao.create({
            id_animal,
            id_usuario,
            dt_adocao: new Date(), // Data atual
            status_solicitacao: 'Pendente',
            observacoes: observacoes || 'Solicitação inicial pelo site.'
        });

        return res.status(201).send({ 
            mensagem: "Solicitação de adoção criada com sucesso.",
            solicitacao: novaSolicitacao
        });

    } catch (erro) {
        console.error("Erro ao criar solicitação de adoção:", erro);
        return res.status(500).send({ mensagem: "Erro interno do servidor ao processar a solicitação." });
    }
};

export { criarUsuarioCompleto, listarUsuarios, buscarUsuarioPorId, criarSolicitacaoAdocao };