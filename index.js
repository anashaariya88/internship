var express=require("express"); //we import by putting in variable
var app=express();//initialising express
app.use(express.json());//middleware after app initialisation  //tells express to parse request.body?


app.post('/',async(req,res)=>{
try {await student(req.body).save();          //api to send data
    res.send("data send cheythu")             //if a request body like student comes save it

    
} catch (error) {
    console.log(error)
}
});


app.get('/',async(req,res)=>{
try {var val=await student.find()              //api to get data
      res.send(val)
    } catch (error) {
    console.log(error)
}
});

app.delete("/:id",async(req,res)=>{
    try{
        await student.findByIdAndDelete(req.params.id);
        res.send("data poyi");
    }catch(error){
        console.log(error);
    }
});

app.get("/:id",async(req,res)=>{
    try{
        var n=await student.findById(req.params.id);
        res.send(n);
    }catch(error){
        console.log(error);
    }
});

app.put("/:id",async(req,res)=>{
    try{
        await student.findByIdAndUpdate(req.params.id,req.body);
        res.send("data update aayi");
    }catch(error){
        console.log(error); 
    }
});

    
    


try {
    
} catch (error) {
    
}





var port=3000;
var student=require("./student");

require("./db")
app.get("/",(req,res)=>{res.send("anasha")}) //api


app.listen(port,()=>{
    console.log(`Server running in ${port}`)
}); //listening must come last
