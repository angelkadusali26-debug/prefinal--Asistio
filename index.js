const express = require(`express`)
const app = express()

const PORT = 3005

const db = require(`,/nodels`)

db.sequelize.syc().then(() => {
    app.listen(PORT,
        () => console.log(`Server Running at http:/localhost:${PORT}`)
    )
})