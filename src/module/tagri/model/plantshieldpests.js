"use strict";

module.exports = (sequelize, DataTypes) => {
  const PlantshieldPests = sequelize.define(
      "PlantshieldPests",
      {
        nome: DataTypes.STRING,
        imagem: DataTypes.STRING,
        classe: DataTypes.STRING
      },
      {
        sequelize,
        modelName: "PlantshieldPests",
        schema: "tagri",
        tableName: "pragas",
      },
  );

  PlantshieldPests.associate = function (model) {
    model.PlantshieldPests.belongsTo(model.PlantshieldCultureParts, {
      foreignKey: "id_parte_cultura",
      as: "parte_cultura",
    });
  };

  return PlantshieldPests;
};
