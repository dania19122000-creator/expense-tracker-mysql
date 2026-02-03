const db = require('../models');
const Record = db.Record;

const allowedCategories = [
  'Home & Housing',
  'Transportation',
  'Leisure & Entertainment',
  'Food & Dining',
  'Other'
];

function validateExpense(body) {
    const errors = [];
    const { name, category, date, amount } = body;
    if (!name || typeof name !== 'string' || name.trim().length < 1 || name.trim().length > 50) {
        errors.push('Name is required and must be between 1 and 50 characters.');

    }

    const parsedDate = new Date(date);
    if (!date || Number.isNaN(parsedDate.getTime())) {
        errors.push('date must be a valid date');
    }

    if (!category || !allowedCategories.includes(category.trim())) {
        errors.push(`category must be one of: ${allowedCategories.join(', ')}`);
    }

    const numAmount = Number(amount);
    if (!Number.isInteger(numAmount) || numAmount <= 0 || numAmount > 99999) {
        errors.push('amount must be a positive integer not exceeding 99999');
    }
    return errors;


        
};

exports.list = async (req, res) => {
    try {
        const records = await Record.findAll({
            where: { UserId: req.user.id },
            order: [['date', 'DESC']]
        });
        return res.json({ records });

    } catch (e) {
        return res.status(500).json({ message: 'Server error', error: String(e) });
    }
};

exports.getById = async (req, res) => {
    try {
        const record = await Record.findOne({
            where: { id: req.params.id, UserId: req.user.id }
        });
        if (!record) return res.status(404).json({ message: 'Record not found' });
        return res.json({ record });
    } catch (e) {
        return res.status(500).json({ message: 'Server error', error: String(e) });
    }
};

exports.create = async (req, res) => {
    try {
        const errors = validateExpense(req.body);
        if (errors.length) return res.status(400).json({ message: 'Validation failed', errors });

        const { name, category, date, amount } = req.body;

        const record = await Record.create({
            name: String(name).trim(),
            date: new Date(date),
            category,
            amount: Number(amount),
            UserId: req.user.id
        });

        return res.status(201).json({ message: 'Record created', record });

    } catch (e) {
        return res.status(500).json({ message: 'Server error', error: String(e) });

    }

};

exports.update = async (req, res) => {
    try {
        const errors = validateExpense(req.body);
        if (errors.length) return res.status(400).json({ message: 'Validation failed', errors });

        const record = await Record.findOne({
            where: { id: req.params.id, UserId: req.user.id }
        })
        if (!record) return res.status(404).json({ message: 'Not found' });

        const { name, category, date, amount } = req.body;

        record.name = String(name).trim();
        record.date = new Date(date);
        record.category = category;
        record.amount = Number(amount);

        await record.save();
        return res.json({ message: 'Record updated', record });
    } catch (e) {
        return res.status(500).json({ message: 'Server error', error: String(e) });
    }
};

exports.remove = async (req, res) => {
    try {
        const deleted = await Record.destroy({
            where: { id: req.params.id, UserId: req.user.id }
        
        });
        if (!deleted) return res.status(404).json({ message: 'Not found' });
    } catch (e) {
        return res.status(500).json({ message: 'Server error', error: String(e) });
    }
}