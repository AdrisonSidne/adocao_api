import{DataTypes} from 'sequelize';
import { conexao } from '../database.js';

const Saude = conexao.define("saude",{
    id_suade:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    id_animal:{
        type: DataTypes.INTEGER,
        allowNull: false
    },
    dt_registro:{
        type: DataTypes.DATEONLY,
        defaultValue: DataTypes.NOW
    },
    veterinario:{
        type: DataTypes.STRING(100)
    },
    diagnostico:{
        type: DataTypes.STRING(255)
    },
    medicamentos:{
        type: DataTypes.TEXT
    },
    status_geral:{
        type: DataTypes.DATEONLY
    }
})
export {Saude}