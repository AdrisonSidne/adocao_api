import {Sequelize} from 'sequelize';
const conexao = new Sequelize(process.env.CONEXAO_SUPABASE)
export{conexao}
