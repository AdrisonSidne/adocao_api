import{DataTypes} from 'sequelize';
import { conexao } from '../database';

const animal = conexao.define("animal", {
    id_animal:{
    type:DataTypes.INTEGER,
    primaryKey: true
    },

})

export{animal}