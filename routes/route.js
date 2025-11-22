const express = require("express");
const userController = require("../controlls/userController");
const jwtmiddleware = require("../Middlewares/JWTMiddleware");
const moneyController = require("../controlls/MoneyController");
const loanController=require("../controlls/LoanControl")
const contactController=require("../controlls/ContactController")

const route = express.Router();

// USER
route.post("/register", userController.register);
route.post("/login", userController.login);

route.post("/addmoney", jwtmiddleware,moneyController.addMoney);
route.get("/getmoney", jwtmiddleware,moneyController.getmoney);
route.get("/gettransactions", jwtmiddleware,moneyController.getTransactions);
route.post("/retrievemoney", jwtmiddleware,moneyController.retrieveMoney);


route.post("/addloan",jwtmiddleware,loanController.addLoan)

route.post("/addcontact",jwtmiddleware,contactController.addContact)






module.exports = route;
