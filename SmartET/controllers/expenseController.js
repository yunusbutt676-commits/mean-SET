import Expense from '../models/expenseModel.js';

export const getExpenses = async (req, res) => {
  try {
    let expenses;

    if (req.user.role === 'admin') {
      expenses = await Expense.find().populate('user', 'name email').sort({ createdAt: -1 });
    } else {
      // Users see their own expenses + admin-added ones
      expenses = await Expense.find({
        $or: [
          { user: req.user.id },           // user's own expenses
          // If you want to show admin-added expenses, add a flag in expense: isAdmin: true
        ]
      }).populate('user', 'name email').sort({ createdAt: -1 });
    }

    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



export const createExpense = async (req, res) => {
  const { title, category, amount } = req.body;
  const expense = await Expense.create({ user: req.user.id, title, category, amount });
  res.status(201).json(expense);
};

export const updateExpense = async (req, res) => {
  const expense = await Expense.findById(req.params.id);
  if (!expense) return res.status(404).json({ message: 'Expense not found' });

  if (expense.user.toString() !== req.user.id) return res.status(403).json({ message: 'Not authorized' });

  const updated = await Expense.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
};

export const deleteExpense = async (req, res) => {
  const expense = await Expense.findById(req.params.id);
  if (!expense) return res.status(404).json({ message: 'Expense not found' });

  if (expense.user.toString() !== req.user.id) return res.status(403).json({ message: 'Not authorized' });

  await expense.deleteOne();
  res.json({ message: 'Expense removed' });
};
