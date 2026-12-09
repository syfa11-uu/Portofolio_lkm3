'use strict';
module.exports = {
async up(queryInterface, Sequelize) {
await queryInterface.createTable("Projects", {
id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
user_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: "Users", key: "id" }, onDelete: "CASCADE" },
title: { type: Sequelize.STRING(150), allowNull: false },
description: { type: Sequelize.TEXT },
image: { type: Sequelize.STRING(255) },
github_url: { type: Sequelize.STRING(255) },
demo_url: { type: Sequelize.STRING(255), allowNull: true },
createdAt: { allowNull: false, type: Sequelize.DATE },
updatedAt: { allowNull: false, type: Sequelize.DATE }
});
},
async down(queryInterface) { await queryInterface.dropTable("Projects"); }
};
