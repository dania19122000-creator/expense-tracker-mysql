module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    name: DataTypes.STRING,
    email: DataTypes.STRING,
    password: DataTypes.STRING,
    resetToken: DataTypes.STRING,
    resetTokenExp: DataTypes.DATE
  }, {
    tableName: 'Users',   // 🔥 ВАЖНО
    freezeTableName: true // 🔥 ВАЖНО
  });

  return User;
};
