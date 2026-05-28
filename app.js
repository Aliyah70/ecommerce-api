const express=require("express");
const app= express();
const fs = require("fs");

app.use(express.json());
const products = JSON.parse(fs.readFileSync('./data/products.json', 'utf8'));

app.get('/api/v1/products', (req,res) => {
    res.status(200).json({
        status: "success",
        results: products.length,
        data: {
            products
        }
 });
});

app.get('/api/v1/products/:id', (req,res) => {
console.log(req.params);
const {id}= req.params;

const singleProduct= products.find(product => product.id === Number(id));
if(!singleProduct){
    return res.status(404).json({
        status: "fail",
        message: "Product not found"
    });
}

res.status(200).json({
        status: "success",
        data: {
            product: singleProduct
        }
 });
});

 //const id =req.params.id;
//  const product = products.find(p=> p.id === id);

app.post('/api/v1/products',(req, res) => {
    console.log(req.body);
const body = req.body;
const newId= products.at(-1).id +1;
const newProducts= {id: newId, ...body};
products.push(newProducts);
fs.writeFile('./data/products.json', JSON.stringify(products), err => {
    if(err){
       return res.status(500).json({
        status:"error",
        message: "could not save products"
       });
    }


});
});

 app.patch('/api/v1/products/:id',(req, res) => {
    const id = Number(req.params.id);
    const product = products.find(el => el.id);

    if(!product)return res.status(404).json({message:"Product not found"});

    // Update the product object with new data from req.body
    Object.assign(product,req.body);

    // Save the updated products array to the file
    fs.writeFile('${__dirname}/data/product.json',JSON.stringify(products), err =>{
        if(err)return res.status(500).json({message:'Error saving data'});

        res.status(200).json({status:'success', data:{product}});
    });
 });

 app.delete('/api/v1/products/:id',(req, res)=>{
    const id = Number(req.params.id);
    const index = products.findIndex(el => el.id === id);

    if(index === -1)return
    res.status(404).json({message:'Product not found'});
    // Remove the product from the array
    products.splice(index, 1);
    // Save the updated array to the file
    fs.writeFile('${__dirname}/data/product.json',JSON.stringify(products),err =>{
        if(err)return res.status(500).json({message:'Error saving data'});
        res.status(204).json({status:'success',data:null});
    });
 });




app.listen(5000,() => {
  console.log('Server is running on port 5000');
});
   