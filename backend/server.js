const express = require("express");

const mongoose = require("mongoose");

const cors = require("cors");

require("dotenv").config();

const app = express();

// MIDDLEWARE

app.use(cors());

app.use(express.json());

// ================= MONGODB CONNECT =================

// ================= MONGODB CONNECT =================

mongoose.connect(process.env.MONGO_URI, {
  tls: true,
  tlsAllowInvalidCertificates: true,
})
.then(() => {
  console.log("MongoDB Connected");
})
.catch((err) => {
  console.log(err);
});
app.get("/", (req, res) => {
  res.send("Backend Server Running Successfully");
});

// ================= SCHEMA =================

const studentSchema = new mongoose.Schema({

  name:String,

  email:String,

  course:String

});

const Student = mongoose.model("Student", studentSchema);
// ================= USER SCHEMA =================

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

const userSchema = new mongoose.Schema({

  name:String,

  email:String,

  password:String

});

const User = mongoose.model("User", userSchema);

// ================= ROUTE =================

app.post("/admission", async(req,res)=>{

  try{

    const newStudent = new Student({

      name:req.body.name,

      email:req.body.email,

      course:req.body.course

    });

    await newStudent.save();

    res.json({

      success:true,

      message:"Admission Form Submitted"

    });

  }

  catch(error){

    res.json({

      success:false,

      message:"Error"

    });

  }

});
// ================= SIGNUP =================

app.post("/signup", async(req,res)=>{

  try{

    const {name,email,password} = req.body;

    // CHECK USER

    const existingUser = await User.findOne({email});

    if(existingUser){

      return res.json({

        success:false,

        message:"User Already Exists"

      });

    }
    // ================= LOGIN =================

app.post("/login", async(req,res)=>{

  try{

    const {email,password} = req.body;

    // FIND USER

    const user = await User.findOne({email});

    if(!user){

      return res.json({

        success:false,

        message:"User Not Found"

      });

    }

    // PASSWORD MATCH

    const isMatch = await bcrypt.compare(

      password,
      user.password

    );

    if(!isMatch){

      return res.json({

        success:false,

        message:"Wrong Password"

      });

    }

    // TOKEN

    const token = jwt.sign(

      {

        id:user._id

      },

      process.env.JWT_SECRET,

      {

        expiresIn:"1d"

      }

    );

    res.json({

      success:true,

      message:"Login Successful",

      token

    });

  }

  catch(error){

    res.json({

      success:false,

      message:"Login Error"

    });

  }

});

    // HASH PASSWORD

    const hashedPassword = await bcrypt.hash(password,10);

    // CREATE USER

    const newUser = new User({

      name,
      email,
      password:hashedPassword

    });

    await newUser.save();

    res.json({

      success:true,

      message:"Signup Successful"

    });

  }

  catch(error){

    res.json({

      success:false,
      message:"Signup Error"

    });

  }

});

// ================= SERVER =================

app.get("/", (req, res) => {
  res.send("Backend Server Running Successfully");
});

app.listen(5000, () => {
  console.log("Server is running at http://localhost:5000");
});
app.get("/", (req, res) => {
  res.send("Server is working perfectly!");
});
// ================= GET STUDENTS =================

app.get("/students", async(req,res)=>{

  try{

    const students = await Student.find();

    res.json(students);

  }

  catch(error){

    res.json({

      success:false

    });

  }

});

// ================= DELETE STUDENT =================

app.delete("/students/:id", async(req,res)=>{

  try{

    await Student.findByIdAndDelete(req.params.id);

    res.json({

      success:true,

      message:"Student Deleted"

    });

  }

  catch(error){

    res.json({

      success:false

    });

  }

});
