import 'dotenv/config'
import { Router } from "express";
import { criarAdmin, listarAdmins } from "../controllers/adminController.js";
import { criarUsuarioCompleto, listarUsuarios, buscarUsuarioPorId } from "../controllers/usuarioController.js";
import { criarAnimais, listarAnimais,  buscarAnimaisPorId, atualizarAnimais, deletarAnimais } from "../controllers/animaisController.js";
import { criarRegistroSaude, listarRegistrosSaudeAnimais } from "../controllers/saudeController.js";
import { criarSolicitacaoAdocao, listarSolicitacoes, aprovarAdocao, rejeitarAdocao } from "../controllers/adocaoController.js";
import { fazerLogin } from '../controllers/authControllers,js';

const router = Router();

//Rota Base.
router.get("/", (req, res) => res.send({mensagem: "API de Adoção de Animais Ativa"}))

//Rota de Autenticação.
router.post("/login", fazerLogin);

//Rota de Adiministradores.
router.post("/admins", criarAdmin);
router.get("/admins", listarAdmins);

//Rota de Usuários.
router.post("/usuarios", criarUsuarioCompleto);
router.get("/usuarios", listarUsuarios);
router.get("/usuarios/:id_usuario", buscarUsuarioPorId);

//Rota de Animais.
router.post("/animais", criarAnimais);
router.get("/animais", listarAnimais);
router.get("/animais/:id_animal",  buscarAnimaisPorId);
router.put("/animais/:id_animal", atualizarAnimais);
router.delete("/animais/:id_animal", deletarAnimais);

//Rota de Saúde dos Animais.
router.post("/animais/:id_animal/saude", criarRegistroSaude);
router.get("/animais/:id_animal/saude", listarRegistrosSaudeAnimais);

//Rota de Adoção.
router.post("/adocao", criarSolicitacaoAdocao); 
router.get("/adocao", listarSolicitacoes); 
router.put("/adocao/:id_historico/aprovar", aprovarAdocao);
router.put("/adocao/:id_historico/rejeitar", rejeitarAdocao);

export {router};