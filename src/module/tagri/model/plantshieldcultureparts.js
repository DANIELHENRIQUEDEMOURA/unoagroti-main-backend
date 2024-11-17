"use strict";

module.exports = (sequelize, DataTypes) => {
  const PlantshieldCultureParts = sequelize.define(
      "PlantshieldCultureParts",
      {
        nome: DataTypes.STRING,
        imagem: DataTypes.STRING,
        createdAt: DataTypes.DATE,
        updatedAt: DataTypes.DATE,
      },
      {
        sequelize,
        modelName: "PlantshieldCultureParts",
        schema: "tagri",
        tableName: "parte_cultura",
      },
  );

  PlantshieldCultureParts.associate = function (model) {
    model.PlantshieldCultureParts.belongsTo(model.PlantshieldCultures, {
      foreignKey: "id_cultura",
      as: "culturas",
    });
  };

  return PlantshieldCultureParts;
};
