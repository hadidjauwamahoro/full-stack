const mysql = require("mysql2");

db.connect = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "learning"
})

db.conn((err) => {
    if(err){
        console.log("Database Error", err);
        
    }

    else{
        console.log("MYSQL Connected")
    }
})


