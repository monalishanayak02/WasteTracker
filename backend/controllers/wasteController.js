const Waste = require("../models/Waste");
const contract = require("../config/blockchain");

exports.addWaste = async (req, res) => {
    try {
        const { wasteID, category, quantity, location } = req.body;

        // 1. Send transaction to the Sepolia blockchain
        const tx = await contract.updateWaste(
            Number(wasteID),
            category,
            location,
            "Collected"
        );

        // 2. Wait for network confirmation (Do not cancel Thunder Client!)
        const receipt = await tx.wait();

        // 3. Safety check: Use a dummy ID for testing if no user is logged in
        const creatorId = (req.user && req.user.id) ? req.user.id : "64a1b2c3d4e5f6g7h8i9j0k1";

        // 4. Save the Web3 hash and data to the Web2 MongoDB database
        const waste = await Waste.create({
            wasteID,
            category,
            quantity,
            location,
            status: "Collected",
            transactionHash: receipt.hash,
            createdBy: creatorId
        });

        res.status(201).json({
            success: true,
            message: "Waste Added Successfully to Blockchain & Database",
            transactionHash: receipt.hash,
            waste
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};

exports.updateStatus = async (req, res) => {
    try {
        const waste = await Waste.findById(req.params.id);

        if (!waste) {
            return res.status(404).json({ message: "Waste not found in Database" });
        }

        waste.status = req.body.status;

        // Update blockchain
        const tx = await contract.updateWaste(
            waste.wasteID,
            waste.category,
            waste.location,
            req.body.status
        );

        const receipt = await tx.wait();

        // Update database with new hash
        waste.transactionHash = receipt.hash;
        await waste.save();

        res.json({
            success: true,
            message: "Status Updated on Blockchain & Database",
            transactionHash: receipt.hash,
            waste
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
exports.getWaste = async(req,res)=>{

try{

const waste = await Waste.find()
.populate("createdBy","name email")
.sort({createdAt:-1});

res.json(waste);

}
catch(err){

res.status(500).json({

message:err.message

});

}

};

exports.exportCSV=async(req,res)=>{

const waste=await Waste.find();

let csv="WasteID,Category,Quantity,Location,Status\n";

waste.forEach(w=>{

csv+=`${w.wasteID},${w.category},${w.quantity},${w.location},${w.status}\n`;

});

res.header("Content-Type","text/csv");

res.attachment("waste.csv");

return res.send(csv);

};