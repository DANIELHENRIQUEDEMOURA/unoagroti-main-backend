"use strict";

module.exports = (sequelize, DataTypes) => {
  const PlantshieldProducts = sequelize.define(
      "PlantshieldProducts",
      {
        marcacomercial: DataTypes.STRING,
        imagem: DataTypes.STRING,
        classificaoambiental: DataTypes.STRING,
        ingredienteativo: DataTypes.STRING,
        dose: DataTypes.STRING,
        classe: DataTypes.STRING,
        tipo: DataTypes.ENUM('agrobiologico', 'biologico', 'quimico')
      },
      {
        sequelize,
        modelName: "PlantshieldProducts",
        schema: "tagri",
        tableName: "produtos",
      },
  );

  PlantshieldProducts.associate = function (model) {
    model.PlantshieldProducts.belongsTo(model.PlantshieldPests, {
      foreignKey: "id_praga",
      as: "pragas",
    });
  };

  PlantshieldProducts.associate = function (model) {
    model.PlantshieldProducts.belongsTo(model.PlantshieldDiseases, {
      foreignKey: "id_doenca",
      as: "doencas",
    });
  };

  return PlantshieldProducts;
};
