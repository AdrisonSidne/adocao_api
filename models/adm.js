import{DataTypes} from 'sequelize';
import { conexao } from '../database';

const adm = conexao.define("adm", {
    id_adm:{
        type: DataTypes.INTEGER,
        primaryKey: true
    },
    id_animal:{
        type: DataTypes.INTEGER,
        Key: true
    },
    id_usuario:{
        type: DataTypes.INTEGER,
        Key: true
    },
    status:{
        type: DataTypes.INTEGER,
        Boolean: true
    }
})