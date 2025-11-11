'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class User extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
            // chỉ định rõ foreignKey là 'groupId' (migrations tạo cột groupId lowercase)
            User.belongsTo(models.Group, { foreignKey: 'groupId' });
            User.belongsToMany(models.Project, { through: models.ProjectUser, foreignKey: 'UserId' });

        }
    }

    User.init({
        username: DataTypes.STRING,
        password: DataTypes.STRING,
        email: DataTypes.STRING,
        address: DataTypes.STRING,
        sex: DataTypes.STRING,
        phone: DataTypes.STRING,
        groupId: DataTypes.INTEGER,
    }, {
        sequelize,
        modelName: 'User',
    });
    return User;
};