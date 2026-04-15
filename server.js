const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// PASTE YOUR STRING BELOW:
// 1. Replace <db_password> with your password
// 2. Added /shieldHer before the ?
const MONGO_URI = "mongodb+srv://vengateshwar082008_db_user:shieldAdmin123@interviewai.o8wi9lw.mongodb.net/shieldHer?retryWrites=true&w=majority&appName=InterviewAI";
mongoose.connect(MONGO_URI)
    .then(() => console.log("✅ ShieldHer Database Connected!"))
    .catch(err => console.error("❌ Connection Error:", err));

// --- USER SCHEMA ---
const userSchema = new mongoose.Schema({
    aadhar: { type: String, unique: true },
    contacts: [String]
});
const User = mongoose.model('User', userSchema);

// --- ROUTES ---

app.post('/api/login', async (req, res) => {
    const { aadhar } = req.body;
    try {
        let user = await User.findOne({ aadhar });
        if (!user) user = await User.create({ aadhar, contacts: [] });
        res.status(200).json(user);
    } catch (err) { res.status(500).send(err); }
});

app.post('/api/save-contacts', async (req, res) => {
    const { aadhar, contacts } = req.body;
    try {
        const user = await User.findOneAndUpdate({ aadhar }, { contacts }, { new: true });
        res.status(200).json(user);
    } catch (err) { res.status(500).send(err); }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));