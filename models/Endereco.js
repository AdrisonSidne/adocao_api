import{DataTypes} from 'sequelize';
import { conexao } from '../database.js';

const Endereco = conexao.define("Endereço",{
    id_endereco:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement:true
    },
    id_usuario:{
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true
    },
    rua:{
        type: DataTypes.STRING(150),
        allowNull: false
    },
    numero:{
        type: DataTypes.STRING(10)
    },
    bairro:{
        type: DataTypes.STRING(100),
        allowNull: false
    },
    cidade:{
        type: DataTypes.STRING(100),
        allowNull: false
    },
    estado:{
        type: DataTypes.CHAR(2),
        allowNull: false
    },
    cep:{
        type: DataTypes.STRING(8),
        allowNull: false
    }
})
export {Endereco}