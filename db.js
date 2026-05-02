var mongoose=require("mongoose");
var url="mongodb://test:123@ac-imyutlr-shard-00-00.txh4ogd.mongodb.net:27017,ac-imyutlr-shard-00-01.txh4ogd.mongodb.net:27017,ac-imyutlr-shard-00-02.txh4ogd.mongodb.net:27017/?ssl=true&replicaSet=atlas-wbn7o7-shard-0&authSource=admin&appName=Cluster0"
//mongoose.connect("connection string").then(()=>{}).catch((err)=>{}); // syntax
//then is what to do after connectinga dn catch is what to do if any errors??
mongoose.connect(url).then(()=>{console.log("Connected to db")}).catch((err)=>{console.log(err)});

