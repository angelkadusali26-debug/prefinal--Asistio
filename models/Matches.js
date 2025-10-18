const { DataTypes } = require("sequelize");

module.export = (sequelize, DataTypes) => {
    const Matches = sequelize.define("Matches", {
        matches_id: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        home_team_id: {
            type: DataTypes.INTEGER,
            allowNull: true.value,
        },
        awat_team_id: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        schedule_date: {
            type: DataTypes.DATE,
            allowNull: true,
        },
        location,
    });
};