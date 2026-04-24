let exp = require("express")
const { saveData, showdata } = require("../Controller/Logic")

let route = exp.Router()

route.post("/jao" , saveData)
route.get("/lao" , showdata)

module.exports=route
