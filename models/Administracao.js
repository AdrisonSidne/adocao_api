import{DataTypes} from 'sequelize';
import { conexao } from '../database.js';

const Administracao = conexao.define("administração", {
    id_adm:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    status:{
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    nome:{
        type: DataTypes.STRING(150),
        allowNull: false
    },
    email:{
        type: DataTypes.STRING(250),
        unique: true
    }
  
})
export {Administracao}