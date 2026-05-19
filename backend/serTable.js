const db = require("./db")


function getUser(id, name, password){
    conn.query("SELECT * FROM user values(?, ?, ?)" [id, name, password])
}


