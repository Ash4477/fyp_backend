import Bill from "../models/bill.js";
import catchAsyncErrors from "../middlewares/catchAsyncErrors.js";
import ErrorHandler from "../utils/ErrorHandler.js";

// Get all bills
const getAllBills = catchAsyncErrors(async (req, res) => {
  const bills = await Bill.find();
  res.status(200).json(bills);
});

// Get bill by ID
const getBillById = catchAsyncErrors(async (req, res) => {
  res.json(res.bill);
});

// Create a new bill
const createBill = catchAsyncErrors(async (req, res) => {
  const { title, dueDate, amount, isCleared } = req.body;

  const bill = new Bill({
    title,
    dueDate,
    amount,
    isCleared,
  });

  const newBill = await bill.save();
  res.status(201).json(newBill);
});

// Update an existing bill
const updateBill = catchAsyncErrors(async (req, res) => {
  const { title, dueDate, amount, isCleared } = req.body;

  if (title != null) res.bill.title = title;
  if (dueDate != null) res.bill.dueDate = dueDate;
  if (amount != null) res.bill.amount = amount;
  if (isCleared != null) res.bill.isCleared = isCleared;

  const updatedBill = await res.bill.save();
  res.json(updatedBill);
});

// Delete a bill
const deleteBill = catchAsyncErrors(async (req, res) => {
  await res.bill.deleteOne();
  res.json({ message: "Bill deleted" });
});

// Middleware to fetch bill by ID
const getBill = catchAsyncErrors(async (req, res, next) => {
  const bill = await Bill.findById(req.params.id);
  if (bill == null) {
    return next(new ErrorHandler("Bill not found", 404));
  }
  res.bill = bill;
  next();
});

export {
  getBill,
  getAllBills,
  getBillById,
  createBill,
  updateBill,
  deleteBill,
};
