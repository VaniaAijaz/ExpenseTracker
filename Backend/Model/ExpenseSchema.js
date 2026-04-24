const mongo = require("mongoose");

let expense = new mongo.Schema({
    title: {
        type: String,
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    category: {
        type: String,
        required: true,
    },
    date: {
        type: Date,
        required: true
    },
     note: {
        type: String,
        trim: true,
        default: ""
    },
    Record_added_at: {
        type: Date,
        default: Date.now
    }
});

let export_expense = mongo.model("Expense", expense);
module.exports = export_expense;