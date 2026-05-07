const Client = require("../models/Client");

const createClient = async (req, res) => {
  try {
    const user_Id = req.user;
    const savedClient = await Client.create({
      ...req.body,
      userId: user_Id,
    });
    res.status(201).json(savedClient);
  } catch (err) {
    res.status(400).json({ message: "Check your data or connection" });
  }
};
const getClient = async (req, res) => {
  try {
    const clientList = await Client.find({ userId: req.user });
    res.status(200).json(clientList);
  } catch (error) {
    res.status(400).json({ message: "Check your data or connection" });
  }
};
const deleteClient = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user;
    const client = await Client.findByIdAndDelete({ _id: id, userId: userId });
    if (!client) {
      res.status(400).json({ msg: "Client Not found" });
    }
    res.status(200).json({ msg: "Client Deleted Successfully" });
  } catch (error) {
    res.status(400).json({ message: "Check your data or connection" });
  }
};
const updateClient = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user; // From your auth middleware
    const updatedClient = await Client.findOneAndUpdate(
      { _id: id, userId: userId },
      { $set: req.body },
      { new: true, runValidators: true },
    );

    if (!updatedClient) {
      return res
        .status(404)
        .json({ message: "Client not found or unauthorized" });
    }

    res.status(200).json(updatedClient);
  } catch (error) {
    console.error("Update Error:", error);
    res
      .status(400)
      .json({ message: "Failed to update client. Check your data.", error });
  }
};
const getSingleClient = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user; // From your authMiddleware

    const client = await Client.findOne({ _id: id, userId: userId });

    if (!client) {
      return res
        .status(404)
        .json({ message: "Client not found or unauthorized" });
    }

    res.status(200).json(client);
  } catch (error) {
    res.status(400).json({ message: "Invalid ID format or connection error" });
  }
};
module.exports = {
  createClient,
  getClient,
  deleteClient,
  updateClient,
  getSingleClient,
};
