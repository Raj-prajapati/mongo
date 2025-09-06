// const express=require("express")
// const app=express();

// const userModel=require("./usermodal");
// const usermodal = require("./usermodal");

// app.get("/",(req,res)=>{
//     console.log("hey");
//     res.send("hello world")
    
// })

// app.get("/create", async (req,res)=>{
//     const createuser=await userModel.create({
//         name:"akash",
//         username:"aksh123",
//         email:"raj@gmail.com"
//     })
//     res.send(createuser)
    
// })
// // app.get("/create", async (req,res)=>{
// //     const createuser=await userModel.create({
// //         name:"akash",
// //         username:"akash123",
// //         email:"raj@gmail.com"
// //     })
// //     res.send(createuser)
    
// // })

// app.get("/update",async (req,res)=>{
//    const updateuser=await usermodal.findOneAndUpdate({username:"raj"},{name:"raj prajapati"},{new:true})

//    res.send(updateuser)
// })

// app.get("/read",async (req,res)=>{
//    const read=await userModel.find();
//    res.send(read);
// })

// app.get("/delete",async (req,res)=>{
//     const user=await userModel.findOneAndDelete({username:"raj"})

//     res.send(user)
//     console.log("deleted");
    
// })
   


// app.listen(3000);

const express= require("express")
const app=express();
const path=require("path")
app.set("view engine","ejs")

app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname,"public")))

const usermodel=require("./models/user")

app.get("/",(req,res)=>{
    res.render("index")
})

app.get("/read",async (req,res)=>{
    let users=await usermodel.find();
    res.render("read",{users})
    
})

app.post("/create",async (req,res)=>{
    let{name,email,img}=req.body

    let user=await usermodel.create({
        name:name,
        email:email,
        img:img
    })
    res.redirect("/read")
})

app.get("/delete/:id",async (req,res)=>{
   let user=await usermodel.findOneAndDelete({_id:req.params.id})
   res.redirect("/read")
})

app.get("/edit/:userid", async(req,res)=>{
    let user=await usermodel.findOne({
        _id:req.params.userid
    })
    res.render("edit",{user})
})

app.post("/update/:userid", async(req,res)=>{
    let{name,email,img}=req.body
    let user= await usermodel.findOneAndUpdate({
        _id:req.params.userid},{img,name,email},{new:true})
        res.redirect("/read")
})

app.listen(3000);