let abc = require("express");
let c = require("cors");
const route = require("./Route/Routes");
const my_db_connection = require("./DBconnection");
require("dotenv").config();

let myApp = abc();

myApp.use(c());
myApp.use(abc.json());
myApp.use("/", route);

my_db_connection().then(() => {
    myApp.listen(process.env.PORT, () => {
        console.log(`Server started at :http://localhost:${process.env.PORT}`);
        console.log("Database Connected!");
    });
}).catch((E) => {
    console.log(E);
});