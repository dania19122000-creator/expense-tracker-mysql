// 'use strict';

// module.exports = (sequelize, DataTypes) => {
//     const Record = sequelize.define('Record', {
//         name: DataTypes.STRING,
//         category: DataTypes.STRING,
//         date: DataTypes.DATE,
//         amount: DataTypes.INTEGER
//     }, {});

//     Record.associate = function (models) {
//         Record.belongsTo(models.User, { foreignKey: 'UserId' });
//     };
//     return Record;
    
// };
module.exports = (sequelize, DataTypes) => {
  const Record = sequelize.define(
    'Record',
    {
      name: DataTypes.STRING,
      category: DataTypes.STRING,
      date: DataTypes.DATE,
      amount: DataTypes.INTEGER
    },
    {
      tableName: 'Records',
      freezeTableName: true
    }
  )

  Record.associate = models => {
    Record.belongsTo(models.User)
  }

  return Record
}


