
async function logoutUser(req,res){
    try{
        res.cookie("token","").status(200).json("Logout successful");
    }
    catch(err){
        console.log(err.message);
        res.status(400).json({message:err.message});
    }
}

export {logoutUser};
