'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        /**
         * Add seed commands here.
         *
         * Example:
         * await queryInterface.bulkInsert('People', [{
         *   name: 'John Doe',
         *   isBetaMember: false
         * }], {});
         */

        await queryInterface.bulkInsert('Users', [
            {
                username: 'John11',
                password: 'password11',
                email: 'John11@gmaail.com',
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                username: 'John12',
                password: 'password12',
                email: 'john12@gmail.com',
                createdAt: new Date(),
                updatedAt: new Date(),
            },
            {
                username: 'John13',
                password: 'password13',
                email: 'Jouhn13@gmail.com',
                createdAt: new Date(),
                updatedAt: new Date(),
            }
        ], {});
    },

    down: async (queryInterface, Sequelize) => {
        /**
         * Add commands to revert seed here.
         *
         * Example:
         * await queryInterface.bulkDelete('People', null, {});
         */
    }
};
