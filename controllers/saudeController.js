import { Saude } from '../models/Saude.js';
// import { Animal } from '../models/Animal.js';
import { Animais } from '../models/Animais.js';

const criarRegistroSaude = async (req, res) => {
    try {
        const { id_animais } = req.params;
        const { veterinario, diagnostico, medicamentos, status_geral, dt_proximo_exame } = req.body;

        const animal = await Animais.findByPk(id_animais);
        if (!animal) {
            return res.status(404).send({ mensagem: "Animal não encontrado." });
        }
        
        const registro = await Saude.create({
            id_animais,
            veterinario,
            diagnostico,
            medicamentos,
            status_geral,
            dt_proximo_exame
        });

       return res.status(201).send({ mensagem: `Registro de saúde adicionado para o animal: ${animal.nome}`, registro });
    } catch (error) {
        console.error(error);
       return res.status(500).send({ mensagem: 'Erro interno ao registrar a saúde do animal.' });
    }
};

const listarRegistrosSaudeAnimais = async (req, res) => {
    try {
        const { id_animal } = req.params;
        
        const registros = await Saude.findAll({ 
            where: { id_animal },
            order: [['dt_registro', 'DESC']] 
        });

       return res.status(200).send(registros);
    } catch (error) {
        console.error(error);
       return res.status(500).send({ mensagem: 'Erro interno ao listar registros de saúde.' });
    }
};

export { criarRegistroSaude, listarRegistrosSaudeAnimais };