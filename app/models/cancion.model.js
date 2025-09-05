const { extensions } = require('sequelize/lib/utils/validator-extras')

module.exports = (sequelize, Sequelize) => {
    const Cancion = sequelize.define('cancion', {
        nombre: {
            type: Sequelize.STRING,
        },
        desc: {
            type: Sequelize.STRING,
        },
        artista: {
            type: Sequelize.STRING,
        },
        duracion: {
            type: Sequelize.INTEGER,
        },

        extension: {
            type: Sequelize.STRING,
        },
        album: {
            type: Sequelize.STRING,
        },
        anio_publicacion: {
            type: Sequelize.INTEGER,
        },
    })
    return Cancion
}
