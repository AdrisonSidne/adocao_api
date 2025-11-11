import {Sequelize} from 'sequelize';
const conexao = new Sequelize(Process.env.CONEXAO_SUPABASE)
export{conexao}
