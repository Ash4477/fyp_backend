import Visitor from "../models/visitor.js";

const getAllVisitors = async (req, res) => {
  try {
    const visitors = await Visitor.find();
    res.status(200).json(visitors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getVisitorById = async (req, res) => {
  res.json(res.visitor);
};

const createVisitor = async (req, res) => {
  const { name, phoneNumber, visitDate, type, status, photoUrl, entryCode } =
    req.body;

  const visitor = new Visitor({
    name,
    phoneNumber,
    visitDate,
    type,
    status,
    photoUrl,
    entryCode,
  });

  try {
    const newVisitor = await visitor.save();
    res.status(201).json(newVisitor);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateVisitor = async (req, res) => {
  const fields = [
    "name",
    "phoneNumber",
    "visitDate",
    "type",
    "status",
    "photoUrl",
    "entryCode",
  ];

  fields.forEach((field) => {
    if (req.body[field] != null) {
      res.visitor[field] = req.body[field];
    }
  });

  try {
    const updatedVisitor = await res.visitor.save();
    res.json(updatedVisitor);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteVisitor = async (req, res) => {
  try {
    await res.visitor.deleteOne();
    res.json({ message: "Visitor deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getVisitor = async (req, res, next) => {
  let visitor;
  try {
    visitor = await Visitor.findById(req.params.id);
    if (visitor == null) {
      return res.status(404).json({ message: "Visitor not found" });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }

  res.visitor = visitor;
  next();
};

export {
  getVisitor,
  getAllVisitors,
  getVisitorById,
  createVisitor,
  updateVisitor,
  deleteVisitor,
};
