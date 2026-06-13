const mongoose=require('mongoose');
const Schema=mongoose.Schema;
const bcrypt=require("bcrypt");
const userSchema=new Schema({
    firstName:{
        type:String,
        required:[true, "First name is required"],
        trim:true,
        maxLength:50,
        minLength:2,
    },
    lastName:{
        type:String,
        required:[true, "Last name is required"],
        trim:true,
        maxLength:50,
        minLength:2,
  
    },
    address:{
        street:String,
        city:String,
        country:String,
    },
    email:{
        type:String,
        unique:true,
        required:[true, "Email is required"],
        trim:true,
        maxLength:50,
        minLength:2,
        lowercase:true,
    },
    phoneNumber:{
        type:String,
        unique:true,
        required:[true, "Phone number is required"],
        trim:true,
        maxLength:50,
        minLength:2,
    },
   password:{
    type:String,
    required:true,
    trim:true,
    minLength:8,
   },
   passwordConfirm:{
    type:String,
    trim:true,
    minLength:8,
   },
   passwordChangedAt:Date,
   cart:[
    {
        product:{
            type:Schema.Types.ObjectId,
            ref:'Product',
        },
        quantity:{
            type:Number,
            min:1,
        },
    },
   ],
},
{timestamps:true}
);
userSchema.pre("save",async function(next){
    try{
        if(!this.isModified("password")){
            return next();
        }
        this.password=await bcrypt.hash(this.password,12);
        this.passwordConfirm=undefined;
    }catch(err){
        console.err(err);
    }

})
userSchema.methods.checkPassword=async function(candidatePassword,userPassword){
    return await bcrypt.compare(candidatePassword,userPassword);
}
module.exports=mongoose.model("User,userSchema");
