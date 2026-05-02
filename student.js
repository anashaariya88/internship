var mongoose=require("mongoose");
var studentSchema=mongoose.Schema({
    name:String,                                      //schema creation
    age:Number,
    dept:String,
});
// model creation
// var modelname =  mongoose.model("collection name", schema name)
var studentModel = mongoose.model("student", studentSchema);

module.exports = studentModel;
