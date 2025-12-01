import{DataTypes} from 'sequelize';
import { conexao } from '../database.js';
import { Contato } from './Contato.js';
import { Endereco } from './Endereco.js';

const Usuario = conexao.define("Usuario",{
    id_usuario:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nome_completo:{
        type: DataTypes.STRING(150),
        allowNull: false
    },
    cpf:{
        type: DataTypes.STRING(11),
        allowNull: false,
        unique: true
    },
    dt_cadastro:{
        type: DataTypes.DATEONLY,
        defaultValue: DataTypes.NOW
    },
    status:{
        type: DataTypes.STRING(10),
        defaultValue: 'Ativo'
    }
})

Usuario.hasOne(Contato, { foreignKey: 'id_usuario' });
Usuario.hasOne(Endereco, { foreignKey: 'id_usuario' });

export {Usuario};