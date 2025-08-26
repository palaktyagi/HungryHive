// import jwt from "jsonwebtoken"
// import { secretKey } from "../configuration/jwtConfig.js"


// function generateToken(user){
//     const payload={
//         id:user.id,
//         email:user.email,
//         role:user.role
//     };
//     return jwt.sign(payload,secretKey,{expiresIn:"1h"});
// }

// export {generateToken};

import jwt from "jsonwebtoken"
import { secretKey } from "../configuration/jwtConfig.js"


function generateToken(user){
        // Validate that required fields exist
        if ( !user.email || !user.role) {
            throw new Error("Missing required user information to generate token");
        }
    
    const payload={
        id:user.id,
        email:user.email,
        role:user.role
    };
    return jwt.sign(payload,secretKey,{expiresIn:"1h"});
}

export {generateToken};