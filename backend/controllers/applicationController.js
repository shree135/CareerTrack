import Application from "../models/applicationModel.js";

export async function getApplications(req,res){
    try{
        const data= await Application.find()
        res.status(200).json(data)
    }
    catch(error){
        console.log(error)
        res.status(500).json({message:"Failed to fetch applications"})
    }
}

export async function postApplications(req,res){
    try{
        const application =await Application.create(req.body)
        res.status(201).json(application)
    }
    catch(error){
        res.status(400).json({message:"Failed to create application"})
    }
}

export async function updateApplications(req,res){
    try{
        const update = await Application.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true,runValidators:true}
            )
        if(!update){
            return res.status(404).json({message:"Application not found"})
        }
        else{
            return res.status(200).json(update)
        }
    }
    catch(error){
        res.status(400).json({message:"Failed to update application"})
    }
}

export async function deleteApplication(req,res){
    try{
        const dltApplication = await Application.findByIdAndDelete(req.params.id)
        if(!dltApplication){
            return res.status(404).json({message:"Application not found"})
        }
        res.status(200).json({message:"Successfully deleted"})
    }
    catch(error){
        res.status(500).json({message:"Failed to delete"})
    }
}