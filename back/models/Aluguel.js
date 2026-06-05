import banco from '../Banco.js';
import { DataTypes } from 'sequelize';

const Aluguel = banco.define(
    'alugueis',
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        cliente: DataTypes.STRING,
        data_inicio: DataTypes.DATEONLY,
        data_termino: DataTypes.DATEONLY,
        valor_total: DataTypes.DECIMAL(10, 2),
        categoria_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    },
    {
        freezeTableName: true,
        timestamps: false
    }
);

export default Aluguel;