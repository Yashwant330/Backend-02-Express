let express = require('express');

let app = express();

app.use(express.json())

let users = [
    { name: 'Yashwant', age: 21 },
    { name: 'Prajyoth', age: 20 },
    { name: 'Santosh', age: 21 },
    { name: 'Ketan', age: 20 }
];

//Send the users data from cilent
app.get('/users', (req, res) => {
    res.status(200).json({
        message: 'User Fetched',
        users
    });
});

//Get the daata from the cilent

app.get('/getUser',(req,res)=>{
    console.log(req.body);
    
    res.status(500).json({
        message:'ok'
    })
    
})


let port = 3000;

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});