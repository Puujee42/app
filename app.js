let express = require('express')
let app = express()
app.set("views",'./views')
app.set("view engine", "ejs")
app.get("/",(req,res)=>{
    res.render("home")
})
app.listen(3000,()=>{
    console.log('running on port 3000')
})