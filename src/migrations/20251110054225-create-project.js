'use strict';
module.exports = {
    up: async (queryInterface, Sequelize) => {
        await queryInterface.createTable('Project', {
            id: {
                allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER
            }, name: {
                type: Sequelize.STRING
            }, description: {
                type: Sequelize.STRING
            }, startDate: {
                type: Sequelize.STRING
            }, customerId: {
                type: Sequelize.INTEGER
            },

            createdAt: {
                allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.NOW
            }, updatedAt: {
                allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.NOW
            }
        });
    }, down: async (queryInterface, Sequelize) => {
        await queryInterface.dropTable('Project');
    }
};