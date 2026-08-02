const User = require("../models/Auth");

const getBusinessProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user).select("-password");
    if (!user) return res.status(404).json({ msg: "User not found" });
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ msg: "Server error" });
  }
};

const updateBusiness = async (req, res) => {
  try {
    const userId = req.user;
    console.log("USER ID FROM TOKEN:", userId);
    
    const currentUser = await User.findById(userId);
    if (!currentUser) {
      console.log("USER NOT FOUND:", userId);
      return res.status(404).json({ msg: "User not found" });
    }
    
    const { businessName, logoUrl, logoPublicId, address } = req.body;
    console.log("UPDATE DATA RECEIVED:", { businessName, logoUrl, logoPublicId, address });
    
    const updateData = { 
      businessName, 
      businessEmail: currentUser.email,
      logoUrl, 
      logoPublicId, 
      address 
    };

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: updateData },
      { 
        new: true,
        runValidators: true 
      }
    ).select("-password");

    console.log("UPDATED USER:", updatedUser);
    res.status(200).json(updatedUser);
  } catch (error) {
    console.error("UPDATE ERROR FULL:", error);
    res.status(500).json({ msg: "Update failed", error: error.message });
  }
};

module.exports = { updateBusiness,getBusinessProfile };