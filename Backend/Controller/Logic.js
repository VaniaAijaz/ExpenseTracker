const export_expense = require("../Model/ExpenseSchema");

let saveData = async function (req, res) {
    try {
        let { title, amount, category, date ,note } = req.body;

        let Expense = new export_expense({
            title: title,
            amount: amount,
            category: category,
            note: note,
            date: date
        });

        await Expense.save();
        return res.status(200).json({ msg: "Expense Saved Successfully", Expense });
    } catch (error) {
        return res.status(501).json({ msg: error.message });
    }
};

let showdata = async function (req, res) {
    try {
        let get_data = await export_expense.find().sort({ Record_added_at: -1 });
        return res.status(200).json({ get_data });
    } catch (error) {
        return res.status(501).json({ msg: error.message });
    }
};

module.exports = { saveData, showdata };
