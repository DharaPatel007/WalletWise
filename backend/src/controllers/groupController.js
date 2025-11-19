import Group from "../models/Group.js";

// Create a new group
export const createGroup = async (req, res) => {
  try {
    const { name, participants } = req.body;
    const group = await Group.create({
      name,
      owner: req.user._id,
      participants,
      transactions: [],
    });
    res.status(201).json(group);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all groups for a user
export const getGroups = async (req, res) => {
  try {
    const groups = await Group.find({
      participants: req.user._id,
    }).populate("participants", "name email");
    res.json(groups);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Add a transaction to a group
export const addGroupTransaction = async (req, res) => {
  try {
    const { groupId } = req.params;
    const { amount, type, category } = req.body;

    const group = await Group.findById(groupId);
    if (!group) return res.status(404).json({ message: "Group not found" });

    const transaction = {
      userId: req.user._id,
      amount,
      type,
      category,
    };

    group.transactions.push(transaction);
    await group.save();

    res.status(201).json(group);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get transactions of a group
export const getGroupTransactions = async (req, res) => {
  try {
    const { groupId } = req.params;

    const group = await Group.findById(groupId)
      .populate("transactions.userId", "name email");
    if (!group) return res.status(404).json({ message: "Group not found" });

    res.json(group.transactions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
