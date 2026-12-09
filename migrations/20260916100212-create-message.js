'use strict';
module.exports = {
async up(queryInterface, Sequelize) {
await queryInterface.createTable("Messages", {
id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
name: { type: Sequelize.STRING(100), allowNull: false },
email: { type: Sequelize.STRING(150), allowNull: false },
message: { type: Sequelize.TEXT, allowNull: false },
createdAt: { allowNull: false, type: Sequelize.DATE },
updatedAt: { allowNull: false, type: Sequelize.DATE }
});
},
async down(queryInterface) { await queryInterface.dropTable("Messages"); }
};
