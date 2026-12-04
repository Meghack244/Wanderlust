const mongoose = require("mongoose");
const Schema=mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose").default;

const userSchema = new Schema({
    email:{
        type:String,
        required:true
    },
    // You're free to define your User how you like. Passport-Local Mongoose will add a username, hash and salt field to store the username, the hashed password and the salt value.
    //andre passport-local mongoose automatically adagade username and password yani hashing,salting for passward yallnu automaticaly implement madatte;
    //automatically username and password du schema add agatte because of passport-local mongoose
})

userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model('User', userSchema);