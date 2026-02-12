const express =require('express'); 

const app = express();

app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 3000; 

const path =require('path'); 
app.listen(PORT, () => { 
  console.log('Server running on port', PORT); 
});  

app.get('/', (req, res) => { 
  // res.sendStatus(200);
  res.sendFile(path.join(__dirname, 'index.html')); 
});

app.post('/login', (req, res) => {
    console.log(req.body);
    console.log("accepted");
    res.sendStatus(200);
});