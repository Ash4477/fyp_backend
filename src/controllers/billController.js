import Bill from "../models/bill.js";

// Get all bills
const getAllBills = async (req, res) => {
  try {
    const bills = await Bill.find();
    res.status(200).json(bills);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get bill by ID
const getBillById = async (req, res) => {
  res.json(res.bill);
};

// Create a new bill
const createBill = async (req, res) => {
  const { title, dueDate, amount, isCleared } = req.body;

  const bill = new Bill({
    title,
    dueDate,
    amount,
    isCleared,
  });

  try {
    const newBill = await bill.save();
    res.status(201).json(newBill);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update an existing bill
const updateBill = async (req, res) => {
  const { title, dueDate, amount, isCleared } = req.body;

  if (title != null) res.bill.title = title;
  if (dueDate != null) res.bill.dueDate = dueDate;
  if (amount != null) res.bill.amount = amount;
  if (isCleared != null) res.bill.isCleared = isCleared;

  try {
    const updatedBill = await res.bill.save();
    res.json(updatedBill);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete a bill
const deleteBill = async (req, res) => {
  try {
    await res.bill.deleteOne();
    res.json({ message: "Bill deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Middleware to fetch bill by ID
const getBill = async (req, res, next) => {
  let bill;
  try {
    bill = await Bill.findById(req.params.id);
    if (bill == null) {
      return res.status(404).json({ message: "Bill not found" });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }

  res.bill = bill;
  next();
};

export {
  getBill,
  getAllBills,
  getBillById,
  createBill,
  updateBill,
  deleteBill,
};
