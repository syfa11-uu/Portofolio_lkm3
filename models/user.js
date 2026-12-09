'use strict';
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
class User extends Model {
static associate(models) {
User.hasMany(models.Project, { foreignKey: "user_id" });
}
}
User.init({
name: DataTypes.STRING,
email: { type: DataTypes.STRING, unique: true },
password_hash: DataTypes.STRING
}, {
sequelize,
modelName: "User",
});
return User;
};
