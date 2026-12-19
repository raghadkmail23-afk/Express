/*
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
*/




/*
# Practical Task: Users API (Express.js)

Create a Users API using Node.js and Express.js.

### Users Data
```javascript
let users = [
    { id: 1, name: "Ali", age: 25 },
    { id: 2, name: "Raghad", age: 22 },
    { id: 3, name: "Omar", age: 30 }
];
```
### Requirements

1. **Get All Users:** Create `GET /users` to return all users.

2. **Get User By ID:** Create `GET /users/:id` using `req.params`. Return 404 if the user doesn't exist.

3. **Search By Name:** Use `req.query` to search users by name.

4. **Filter By Age:** Use `req.query` to return users whose age is greater than or equal to `minAge`.

5. **Combine Search & Filter:** Allow searching by name and filtering by age in the same request.

### Example URLs
- `/users`
- `/users/2`
- `/users?name=Raghad`
- `/users?minAge=25`
- `/users?name=Omar&minAge=25`

### Requirements
- Use Express.js and GET requests.
- Practice `req.params`, `req.query`, `find()`, and `filter()`.
- Return responses using `res.json()` and appropriate status codes.
*/
const express = require('express');
const app = express();

let users = [
    { id: 1, name: "ali", age: 25 },
    { id: 2, name: "Raghad", age: 22 },
    { id: 3, name: "Omar", age: 30 }
];

app.get('/users', (req, res) => {
    let result = users;
    if (req.query.name) {
        result = result.filter(
            u => u.name.toLowerCase() === req.query.name.toLowerCase()
        );
    }
    if (req.query.minAge) {
        const minAge = Number(req.query.minAge);
        result = result.filter(u => u.age >= minAge);
    }
    res.json(result);
});
app.get('/users/:id', (req, res) => {
    const userId = Number(req.params.id);
    const user = users.find(u => u.id === userId);
    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }
    res.status(200).json(user);
});
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
