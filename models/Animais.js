import{DataTypes} from 'sequelize';
import { conexao } from '../database.js';

const Animais = conexao.define("animais", {
    id_animal:{
    type:DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
    },
    nome:{
        type: DataTypes.STRING(100),
        allowNull: false
    },
    espesci:{
        type: DataTypes.STRING(50),
        allowNull:false
    },
    raca:{
        type: DataTypes.STRING(50)
    },
    cor:{
        type: DataTypes.STRING(50)
    },
    dt_nascimento:{
        type: DataTypes.DATEONLY
    },
    sexo:{
        type:DataTypes.CHAR(1)
    },
    porte:{
        type: DataTypes.STRING(20)
    },
    status_adocao:{
        type:DataTypes.STRING(20),
        defaultValue: 'Disponível',
        allowNull: false
    }

})

export{Animais}