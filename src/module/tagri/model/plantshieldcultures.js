"use strict";

module.exports = (sequelize, DataTypes) => {
  return sequelize.define(
      "PlantshieldCultures",
      {
        nome: DataTypes.STRING,
        imagem: DataTypes.STRING,
        createdAt: DataTypes.DATE,
        updatedAt: DataTypes.DATE,
      },
      {
        sequelize,
        modelName: "PlantshieldCultures",
        schema: "tagri",
        tableName: "culturas",
      },
  );
};
