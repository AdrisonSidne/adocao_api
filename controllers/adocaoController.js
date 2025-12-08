import { Adocao } from "../models/Adocao.js";
import { Animais } from "../models/Animais.js";
import { Usuario} from "../models/Usuario.js";
import { Contato } from "../models/Contato.js";
import { conexao } from "../database.js";

const criarSolicitacaoAdocao = async (req, res) => {
    const t = await conexao.transaction(); 
    try {
        const { id_animal, id_usuario, observacoes } = req.body;

        if (!id_animal || !id_usuario) {
            await t.rollback();
            return res.status(400).send({ mensagem: "IDs de Animal e Usuário são obrigatórios para a solicitação." });
        }

        const animal = await Animais.findByPk(id_animal, { transaction: t });
        if (!animal) {
            await t.rollback();
            return res.status(404).send({ mensagem: "Animal não encontrado." });
        }
        if (animal.status_adocao !== 'Disponível') {
            await t.rollback();
            return res.status(400).send({ mensagem: `O animal '${animal.nome}' não está disponível para adoção. Status atual: ${animal.status_adocao}.` });
        }

        const novaAdocao = await Adocao.create({
            id_animal,
            id_usuario,
            observacoes,
            status_solicitacao: 'Pendente' 
        }, { transaction: t });

        await Animais.update(
            { status_adocao: 'Reservado' },
            { where: { id_animal: id_animal }, transaction: t }
        );

        await t.commit(); 

        return res.status(201).send({ 
            mensagem: `Solicitação de adoção criada com sucesso! O animal '${animal.nome}' foi reservado.`, 
            adocao: novaAdocao 
        });

    } catch (error) {
        await t.rollback(); 
        console.error("Erro ao criar solicitação de adoção:", error);
        return res.status(500).send({ mensagem: 'Ocorreu um erro interno ao criar a solicitação.' });
    }
};

const listarSolicitacoes = async (req, res) => {
    try {
        const solicitacoes = await Adocao.findAll({
            where: {status_solicitacao: 'Pendente'},
            include: [
                { model: Animais, attributes: ['nome', 'espesci', 'status_adocao'] },
                { 
                    model: Usuario, 
                    attributes: ['nome_completo', 'cpf'],
                    include: [{ model: Contato, attributes: ['email', 'tel_principal'] }] 
                }
            ],
            order: [['dt_adocao', 'DESC']]
        });
        if (solicitacoes.length === 0) {
            return res.status(200).send({ mensagem: "Nenhuma solicitação de adoção pendente encontrada." });
        }
        return res.status(200).send(solicitacoes);
    } catch (error) {
        console.error(error);
        return res.status(500).send({ mensagem: 'Erro interno ao listar solicitações.' });
    }
};

const aprovarAdocao = async (req, res) => {
    const t = await conexao.transaction();
    try {
        const { id_historico } = req.params;
        const { id_adm_aprovador } = req.body; 

        const adocao = await Adocao.findByPk(id_historico, { transaction: t });

        if (!adocao) {
            await t.rollback();
            return res.status(404).send({ mensagem: "Solicitação de adoção não encontrada." });
        }

        if (adocao.status_solicitacao !== 'Pendente') {
            await t.rollback();
            return res.status(400).send({ mensagem: `A solicitação já está ${adocao.status_solicitacao}. `});
        }

        adocao.status_solicitacao = 'Aprovada';
        adocao.id_adm = id_adm_aprovador;
        await adocao.save({ transaction: t });
        await Animais.update(
            { status_adocao: 'Adotado' },
            { where: { id_animal: adocao.id_animal }, transaction: t }
        );

        await t.commit();
       return res.status(200).send({ mensagem: 'Adoção aprovada com sucesso! Animal marcado como Adotado.', adocao });

    } catch (error) {
        await t.rollback();
        console.error(error);
       return res.status(500).send({ mensagem: 'Erro interno ao aprovar a adoção.' });
    }
};

const rejeitarAdocao = async (req, res) => {
    const t = await conexao.transaction();
    try {
        const { id_historico } = req.params;
        const { id_adm_rejeitador } = req.body; 

        const adocao = await Adocao.findByPk(id_historico, { transaction: t });

        if (!adocao) {
            await t.rollback();
            return res.status(404).send({ mensagem: "Solicitação de adoção não encontrada." });
        }

        if (adocao.status_solicitacao !== 'Pendente') {
            await t.rollback();
            return res.status(400).send({ mensagem: `A solicitação já está ${adocao.status_solicitacao}. Não pode ser rejeitada novamente.` });
        }

        // 1. Atualiza o status da solicitação
        adocao.status_solicitacao = 'Rejeitada';
        adocao.id_adm = id_adm_rejeitador;
        await adocao.save({ transaction: t });
        
        // 2. Libera o animal, voltando o status para 'Disponível'
        await Animais.update(
            { status_adocao: 'Disponível' },
            { where: { id_animal: adocao.id_animal }, transaction: t }
        );

        await t.commit();
        return res.status(200).send({ 
            mensagem: 'Adoção rejeitada. O animal foi liberado e está novamente Disponível.', 
            adocao 
        });

    } catch (error) {
        await t.rollback();
        console.error("Erro ao rejeitar adoção:", error);
        return res.status(500).send({ mensagem: 'Erro interno ao rejeitar a adoção.' });
    }
};

export { listarSolicitacoes, aprovarAdocao,  criarSolicitacaoAdocao, rejeitarAdocao }; 