const express=require('express');
const app =express();
app.use(express.json());
let users = [
    { id: 1, name: "Ahmad" },
    { id: 2, name: "Sara" },
    { id: 3, name: "Omar" }
];
app.get('/users',(req,res)=>{
    res.status(200).json(users);
})
app.get('/users/:id',(req,res)=>{
    const userId =Number(req.params.id);
    const user = users.find(u => u.id === userId);
    if(!user){
        return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
});


app.post('/users',(req,res)=>{
const {name}= req.body;
if(!name || typeof name !== 'string' || !name.trim()){
  return res.status(400).json({
            message: "Name is required"
        });  
}

const newUser={
   id: users.length > 0
            ? Math.max(...users.map(user => user.id)) + 1
            : 1,
    name :name.trim()
}
users.push(newUser);
res.status(201).json(newUser);
})





app.listen(3000,()=>{
    console.log("Server running on port 3000");
});