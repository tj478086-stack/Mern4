import Register from "../Model/register.js";
import bcrypt from "bcrypt";

// const register = async (req, res) => {
//   try {
//     const { name, email, password } = req.body;

//     if (!name || !email || !password) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

    
//       const hashpassword = await bcrypt.hash(password, 10);
//       console.log(hashpassword)
//       const saveuser = new Register({ name, email, password: hashpassword})
   
      
//       return res.status(201).json({
//       message: "Data saved succefully",
//       user: saveuser,
//       });
//     }

//     const saveuser = new Register({ name, email, password });
//     await saveuser.save();

//     return res.status(201).json({
//       message: "Data saved successfully",
//       user: saveuser,
//     });

//   }
//   catch (error) {
//     console.error("Error while registering user:", error);
//     return res.status(500).json({ message: "Internal server error" });
//   }
// };



const register = async (req,res) => {
  try {
    const {name ,email,password} = req.body;
    if (!name || !email || !password){
      return res.status(400).json({ message: "All fields are required"});
    }
    const hashpassword=await bcrypt.hash(password,10);
    console.log(hashpassword)
    const saveuser = new Register({name, email, passwoard:hashpassword});
    await saveuser.save();
    return res.status(201).json({
      message: "Data saved successfully",
      user:saveuser,
    });
  }
  catch(error){
    console.error("Error while registering user:", error);
    return res.status(500).json({message: "Internal server error"});
  }
}






const login = async (req, res) => {
  try {
    const { email, password } = req.body;


    // check required fields
    if (!email || !password) {
      return res.status(400).json({ message: "email are password required" });
    }

    // check if user exists
    const user = await Register.findOne({ email });



    if (!user) {
      return res.status(404).json({ message: "user not found" }); 
    }


    // validate password (plain text)
    if (user.password !== password) {
      return res.status(401).json({ message: "invalid password" });
    }

    // login success
    return res.status(200).json({ message: "login successful", user, });

  }
  catch (error) {
    console.error("Error while logging in:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};




const update = async (req, res) => {
  try {
    const {password} = req.body;

    // Check required fields
    if (!password) {
      return res.status(400).json({ message: "name  is required" });
    }

    // Check if user exists
    const user = await Register.findByIdAndUpdate(req.params.id, { password }, { new: true });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    
    

    // Login Success
    return res.status(200).json({
      message: "update successful",
      user,
    });

  } catch (error) {
    console.error("Error while usarupdate in:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

  
 

const Delete = async (req, res) => {
  try {
    const user = await Register.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      message: "Delete data successful",
      user,
    });

  } catch (error) {
    console.error("Error while deleting user:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};







export { register, login, update, Delete  };
