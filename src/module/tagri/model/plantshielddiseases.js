"use strict";

module.exports = (sequelize, DataTypes) => {
  const PlantshieldDiseases = sequelize.define(
      "PlantshieldDiseases",
      {
        nome: DataTypes.STRING,
        imagem: DataTypes.STRING,
        classificacao: DataTypes.STRING,
        descricao: DataTypes.STRING,
        nomecientifico: DataTypes.STRING,
        sintomas: DataTypes.STRING
      },
      {
        sequelize,
        modelName: "PlantshieldDiseases",
        schema: "tagri",
        tableName: "doencas",
      },
  );

  PlantshieldDiseases.associate = function (model) {
    model.PlantshieldDiseases.belongsTo(model.PlantshieldCultureParts, {
      foreignKey: "id_parte_cultura",
      as: "parte_cultura",
    });
  };

  return PlantshieldDiseases;
};
