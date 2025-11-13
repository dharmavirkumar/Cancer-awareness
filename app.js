require("dotenv").config();


const express = require("express");
const app = express();

const port = process.env.PORT || 3000;


app.set("view engine", "ejs");
app.use(express.urlencoded({extended:true}));
app.use(express.static("public"));


app.get("/",(req,res)=>{
    res.render("Index");
})

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);

})