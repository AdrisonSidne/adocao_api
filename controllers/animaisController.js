import { Animais } from "../models/Animais.js";
import { Saude } from "../models/Saude.js";
import { Administracao } from "../models/Administracao.js";
// Você pode precisar importar outros modelos relacionados aqui, como Adocao

// 1. CREATE (Cadastrar novo Animal)
const criarAnimais = async (req, res) => {
    try {
        const { nome, espesci, raca, cor, dt_nascimento, sexo, porte, id_adm } = req.body;
        
        // Validação de campos obrigatórios
        if (!nome || !espesci) {
            return res.status(400).send({ mensagem: "Nome e espéscie são obrigatórios." });
        }
        
        // Validação do campo sexo (M ou F)
        if(sexo && sexo.toUpperCase() !== 'M' && sexo.toUpperCase() !== 'F'){
            return res.status(400).send({ mensagem: "Sexo deve ser 'M' ou 'F'." });
        }
        
        const animalCriado = await Animais.create({ 
            nome, 
            espesci, 
            raca, 
            cor, 
            dt_nascimento, 
            sexo, 
            porte, 
            id_adm 
        });
        
        return res.status(201).send({ mensagem: 'Animal cadastrado com sucesso!', animal: animalCriado });
    } catch (error) {
        console.error(error);
        return res.status(500).send({ mensagem: 'Erro interno ao cadastrar o animal.' });
    }
};

// 2. READ ALL (Listar Animais)
const listarAnimais = async (req, res) => {
    try {
        const whereClause = {};
        // Se a query 'status' vier na URL (ex: /animais?status=Disponível), ela será filtrada
        if (req.query.status) {
            whereClause.status_adocao = req.query.status;
        }

        const animais = await Animais.findAll({ 
             where: whereClause,
             // include: [{ model: Administracao, attributes: ['nome', 'email'] }] // Descomente para incluir o administrador
        });
        
        if (animais.length === 0) {
             return res.status(404).send({ mensagem: 'Nenhum animal encontrado com este critério.' });
        }
        
        return res.status(200).send(animais);
    } catch (error) {
        console.error(error);
        return res.status(500).send({ mensagem: 'Erro interno ao listar os animais.' });
    }
};

// 3. READ BY ID (Buscar Animal por ID)
// PADRONIZADO: Mudamos para usar 'id_animal' na URL (req.params)
const buscarAnimaisPorId = async (req, res) => {
    try {
        // Agora, pegamos o ID do animal do parâmetro da rota (ex: /animais/1)
        const { id_animal } = req.params; 
        
        const animal = await Animais.findByPk(id_animal, { 
             // include: [{ model: Saude }, { model: Administracao, attributes: ['nome', 'email'] }] // Descomente para incluir Saude e Administracao
        });
        
        if (!animal) {
            return res.status(404).send({ mensagem: "Animal não encontrado." });
        }
        
        return res.status(200).send(animal);
    } catch (error) {
        console.error(error);
        return res.status(500).send({ mensagem: 'Erro interno ao buscar o animal.' });
    }
};

// 4. UPDATE (Atualizar informações do Animal)
const atualizarAnimais = async (req, res) => {
    try {
        const { id_animal } = req.params;
        const novosDados = req.body;
        
        // 1. Verificar se o animal existe
        const animalExiste = await Animais.findByPk(id_animal);

        if (!animalExiste) {
            return res.status(404).send({ mensagem: "Animal não encontrado para atualização." });
        }

        // 2. Atualizar o registro no banco de dados
        await Animais.update(novosDados, {
            where: { id_animal: id_animal }
        });
        
        // 3. Buscar o animal atualizado para retornar a resposta
        const animalAtualizado = await Animais.findByPk(id_animal);
        
        return res.status(200).send({ 
            mensagem: 'Animal atualizado com sucesso!', 
            animal: animalAtualizado 
        });

    } catch (error) {
        console.error(error);
        return res.status(500).send({ mensagem: 'Erro interno ao atualizar o animal.' });
    }
};

// 5. DELETE (Excluir Animal)
const deletarAnimais = async (req, res) => {
    try {
        const { id_animal } = req.params;

        // O método destroy remove o registro que corresponde à condição 'where'
        const linhasDeletadas = await Animais.destroy({
            where: { id_animal: id_animal }
        });

        // Se linhasDeletadas for 0, significa que o animal não foi encontrado
        if (linhasDeletadas === 0) {
            return res.status(404).send({ mensagem: "Animal não encontrado para exclusão." });
        }

        return res.status(200).send({ mensagem: 'Animal excluído com sucesso.' });

    } catch (error) {
        console.error(error);
        return res.status(500).send({ mensagem: 'Erro interno ao excluir o animal.' });
    }
};

export { criarAnimais, listarAnimais, buscarAnimaisPorId, atualizarAnimais, deletarAnimais };