const mongoose = require("mongoose");

const wasteSchema = new mongoose.Schema(
{
    wasteID: Number,

    category: String,

    quantity: Number,

    location: String,

    status: {
        type: String,
        default: "Collected"
    },

    transactionHash: String,

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
},
{
    timestamps: true
});

module.exports = mongoose.model("Waste", wasteSchema);