const express = require('express');
const app = express();
const userModel = require('./usermodel');
const usermodel = require('./usermodel');

app.get('/' , (req, res) => {
    res.send("hi");
})
//  app.get('/create' , async (req, res) => {
//      let createduser  = await userModel.create({
//         name: "shaurya",
//         email: "harsh@gmail.com",
//         username: "harsh"

//     })
//     res.send(createduser);
   
// })
 app.get('/create' , async (req, res) => {
     let createduser  = await userModel.create({
        name: "pranav",
        email: "pranv@gmail.com",
        username: "harsh"

    })
    res.send(createduser);
   
})
//  app.get('/create' , async (req, res) => {
//      let createduser  = await userModel.create({
//         name: "saral",
//         email: "saral@gmail.com",
//         username: "harsh"

//     })
//     res.send(createduser);
   
// })

app.get('/update', async(req, res) => {
    let updateuser =  await userModel.findOneAndUpdate({username: "harsh"}, {name:"shaurya tiwari"}, {new: true});
    res.send(updateuser);
})

app.get("/read", async (req, res)=>{
    let users =  await userModel.find();
    res.send(users);
})
// app.get("/read", async (req, res)=>{
//     let users =  await userModel.find({name: "pranav"});
//     res.send(users);
// })

app.get("/delete", async (req, res)=> {
    let dleU = await userModel.findOneAndDelete ({username : "harsh"});
    res.send(dleU);
})
app.listen(3000);