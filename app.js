const express = require('express');
const app = express();
const path = require('path');
const userModel = require('./models/user');

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname,'public')));

app.get('/', (req,res)=>{
    res.render('index');
})
app.get('/read', async (req,res)=>{
    let alluser = await userModel.find()
    res.render('read', {user: alluser});
})
app.get('/delete/:id' , async (req, res)=>{
    let users = await userModel.findOneAndDelete({_id: req.params.id});
    res.redirect("/read");
})
// what is wrong with the above code?There are a couple of issues in the code:

// 1. In the delete route, there is a typo in the variable name `userMode`. It should be `userModel`.
// 2. After deleting a user, you should redirect to the read page instead of rendering it directly with the deleted user data.Here is the corrected code for the delete route:
// app.get('/delete/:id' , async (req, res) => {
//     await userModel.findOneAndDelete({_id: req.params.id});
//     res.redirect("/read");
// }



app.post('/create', async (req ,res) =>{
    let{name, email , image} = req.body;
    let createdUser = await userModel.create({
        name,
        email,
        image
    });
    res.redirect("/read");
})





app.listen(3000);