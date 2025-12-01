import { DataTypes } from "sequelize";
import { conexao } from "../database.js";
import { Animais } from './Animais.js';
import { Usuario } from './Usuario.js';
import { Administracao } from './Administracao.js';

const Adocao = conexao.define("Adocao", {
    id_historico: {
         type: DataTypes.INTEGER,
          primaryKey: true,
           autoIncrement: true
     }, // id_historico: int pk [cite: 43]
    dt_adocao: {
         type: DataTypes.DATEONLY,
          defaultValue: DataTypes.NOW 
     }, // dt_adocao: date [cite: 45]
    status_solicitacao: {
         type: DataTypes.STRING(20),
          defaultValue: 'Pendente'
     }, // status_solicitacao: varchar(20) [cite: 46]
    observacoes: {
         type: DataTypes.TEXT 
     }, // observacoes: text [cite: 47]
    id_animal: { 
        type: DataTypes.INTEGER,
         allowNull: false,
          references: { 
            model: Animais, 
            key: 'id_animal' } 
     }, // id_animal: int fk [cite: 43]
    id_usuario: {
         type: DataTypes.INTEGER, 
         allowNull: false,
          references: { model: Usuario,
             key: 'id_usuario' }
     }, // id_usuario: int fk [cite: 44]
    id_adm: { 
        type: DataTypes.INTEGER,
         references: { model: Administracao,
             key: 'id_adm' } 
     } // Adicionado para rastrear quem APROVOU (relacionamento ADM -> HST D ADÇ)
}, { tableName: 'Historico_Adocao', timestamps: false });

Adocao.belongsTo(Animais, { foreignKey: 'id_animal' });
Adocao.belongsTo(Usuario, { foreignKey: 'id_usuario' });
Adocao.belongsTo(Administracao, { foreignKey: 'id_adm' }); // Admin que aprovou
Animais.hasMany(Adocao, { foreignKey: 'id_animal' });
Usuario.hasMany(Adocao, { foreignKey: 'id_usuario' });

export {Adocao}