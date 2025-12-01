import{DataTypes} from 'sequelize';
import { conexao } from '../database.js';

const Contato = conexao.define("Contato",{
    id_contato:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement:true
    },
    id_usuario:{
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true
    },
    tel_principal:{
        type: DataTypes.STRING(15),
        allowNull: false
    },
    tel_segundario:{
        type: DataTypes.STRING(15)
    },
    email:{
        type: DataTypes.STRING(250),
        allowNull: false,
        unique: true
    }
})
export {Contato}