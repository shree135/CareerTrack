import mongoose from "mongoose"

const applicationSchema=new mongoose.Schema({
    companyName:{
        type:String,
        required:true
    },
    jobName:{
        type:String,
        required:true
    },
    locationName:{
        type:String,
        required:true
    },
    date:{
        type:String,
        required:true
    },
    status:{
        type:String,
        enum:["Applied","Interview","Selected","Rejected"],
        default:"Applied",
        required:true
    },
    notes:{
        type:String
    }

})

const Application = mongoose.model("Application",applicationSchema)
export default Application