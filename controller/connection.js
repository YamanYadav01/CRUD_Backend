import { json } from 'express';
import User from '../schema/userModal.js'

export const Registration = async(req,res)=>{
    try{

        console.log("Registration",req.body)
        const {firstname,lastname,email,phone,gender,dob,hobbies} = req.body;
        
    if(!firstname||!lastname||!email||!phone||!gender||!hobbies){
       return res.status(400).json({
           success: false,
           message: "All fields are required"
        })
    }

       const userdata = await User.findOne({email});
       if(!userdata){
          const newUser = await User.create({
            firstname,
            lastname,
            email,
            phone,
            gender,
            dob,
            hobbie:hobbies

           })
           return res.status(200).json({data:newUser, message:"profile created successfully"})
        }
        else{
            console.log("find user data: ", userdata)
        }
    }catch(error){
         console.error("Error in signup:", error);
        return res.status(500).json({ message: "Server error", error: error.message });
    }
}

export const getUserData = async(req,res)=>{
    try{
        const userData = await User.find();
        return res.status(200).json({data:userData, message:"data fetched successfully"})
    }catch(error){
        return res.status(500).json({ message: "Server error", error: error.message });
    }
}

export const userDeleteData = async(req,res)=>{
    try{
        const userdeleteId = req.params.id;
        // console.log("delete id : ", deleteData)
        await User.findByIdAndDelete({_id:userdeleteId});
        return res.status(200).json({data:deleteUserData, message:"user data successfully"})
    }catch(error){
        return res.status(500).json({ message: "Server error", error: error.message });
    }
}

export const updateUserData = async(req,res)=>{
    try{
        const userId = req.params.id;
        console.log("update data: ", userId)
        const updatedata = req.body;
        console.log("updated data:,", updatedata)
                 await User.findByIdAndUpdate(
                    userId,
                    {
                    firstname:updatedata.firstname,
                    lastname:updatedata.lastname,
                    email:updatedata.email,
                    phone:updatedata.phone,
                    gender:updatedata.gender,
                    dob:updatedata.dob,
                    hobbie:updatedata.hobbies,
                  })

    }catch(error){
        return res.status(500).json({ message: "Server error", error: error.message });
    }
}