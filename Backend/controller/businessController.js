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
    const currentUser = await User.findById(userId);
    if (!currentUser) return res.status(404).json({ msg: "User not found" });
    const { businessName, logoUrl, logoPublicId, address } = req.body;
    const updateData = { 
      businessName, 
      businessEmail: currentUser.email, // Auto-set from Auth model
      logoUrl, 
      logoPublicId, 
      address 
    };

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: updateData },
      { 
        new: true, // Returns the updated document
        runValidators: true 
      }
    ).select("-password");

    res.status(200).json(updatedUser);
  } catch (error) {
    console.error("Update Error:", error);
    res.status(500).json({ msg: "Update failed" });
  }
};

module.exports = { updateBusiness,getBusinessProfile };