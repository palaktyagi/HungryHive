import fs from "fs";
async function uploadImage(req,res){
    
    for(let i=0;i<req.files.length;i++){
        const {path,originalname } =req.files[i];
        const parts=originalname.split('.');
        const extension=parts[parts.length-1];
        const newPath=path+'.'+extension;
        fs.renameSync(path,newPath);
    }
    res.json(req.files);
}

export {uploadImage};