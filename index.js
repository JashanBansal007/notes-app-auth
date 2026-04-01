const express = require("express");
const app = express();
const jwt = require("jsonwebtoken");
app.use(express.json());

const notes = [];
const users = [];   

app.post("/signup", function(req,res){
    const username = req.body.username;
    const password = req.body.password;

    const userExists = users.find(user => user.username == username);

    if(userExists){
        return res.status(403).json({
            message : "User already exists"
        })
    }
    users.push({
        username,
        password
    })
    res.json({
        message : "Signed up successfully"
    })
})

app.post("/signin",function(req,res){
    const username = req.body.username;
    const password = req.body.password;

    const user = users.find(user => user.username == username && user.password == password);

    if(!user){
        return res.status(403).json({
            message : "Invalid credentials"
        })
    }

    const token = jwt.sign({
        username: username
    },"secretkey");

    res.json({
        message : "Signed in successfully",
        token
    })
})

app.post("/notes" , function(req,res){

    const token = req.headers.token;

    if(!token){
        return res.status(403).json({
            message: "you are not logged in"
        })
        return;
    }

    const decoded = jwt.verify(token , "secretkey");
    const username = decoded.username;

    if(!username){
        return res.status(403).json({
            message: "wrong token"
        })
        return;
    }

    const note = req.body.note;
    notes.push({
        username,
        note
    });
    res.json({
        message : "Done"
    })
})

app.get("/notes" , function(req,res){

    const token = req.headers.token;

    if(!token){
        return res.status(403).json({
            message: "you are not logged in"
        })
        return;
    }

    const decoded = jwt.verify(token , "secretkey");
    const username = decoded.username;

    if(!username){
        return res.status(403).json({
            message: "wrong token"
        })
        return;
    }

    const userNotes = notes.filter(note => note.username == username);

    res.json({
        notes : userNotes
    })
})

app.get("/", function(req,res){
    res.sendFile("/home/jashan/course-projects/notes-app/frontend/index.html");
})
app.get("/signin", function(req,res){
    res.sendFile("/home/jashan/course-projects/notes-app/frontend/signin.html");
})
app.get("/signup", function(req,res){
    res.sendFile("/home/jashan/course-projects/notes-app/frontend/signup.html");
})

app.listen(3000);