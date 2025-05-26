import PaymentCard from "../models/paymentCard.js";

const getAllCards = async (req, res) => {
  try {
    const cards = await PaymentCard.find();
    res.status(200).json(cards);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getCardById = async (req, res) => {
  res.json(res.card);
};

const createCard = async (req, res) => {
  const { name, creditCardNumber, expiryMonth, expiryYear, cvv, brand, color } =
    req.body;

  const card = new PaymentCard({
    name,
    creditCardNumber,
    expiryMonth,
    expiryYear,
    cvv,
    brand,
    color,
  });

  try {
    await card.save();
    res.status(201).json(card);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateCard = async (req, res) => {
  if (req.body.name != null) {
    res.card.name = req.body.name;
  }
  if (req.body.creditCardNumber != null) {
    res.card.creditCardNumber = req.body.creditCardNumber;
  }
  if (req.body.expiryMonth != null) {
    res.card.expiryMonth = req.body.expiryMonth;
  }
  if (req.body.expiryYear != null) {
    res.card.expiryYear = req.body.expiryYear;
  }
  if (req.body.cvv != null) {
    res.card.cvv = req.body.cvv;
  }
  if (req.body.brand != null) {
    res.card.brand = req.body.brand;
  }
  if (req.body.color != null) {
    res.card.color = req.body.color;
  }

  try {
    const updatedCard = await res.card.save();
    res.json(updatedCard);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteCard = async (req, res) => {
  try {
    await res.card.deleteOne();
    res.json({ message: "Card deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Middleware
const getCard = async (req, res, next) => {
  let card;
  try {
    card = await PaymentCard.findById(req.params.id);
    if (card == null) {
      return res.status(404).json({ message: "Card not found" });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }

  res.card = card;
  next();
};

export {
  getCard,
  getAllCards,
  getCardById,
  createCard,
  updateCard,
  deleteCard,
};
