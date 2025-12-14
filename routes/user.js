import express from 'express';
import User from '../models/user.js';
const router = express.Router();


// Create user or get existing
router.post('/', async (req, res) => {
const { telegramId, name, startParam } = req.body;
try {
let user = await User.findOne({ telegramId });
if (!user) {
user = new User({ telegramId, name });
await user.save();


// Referral logic
if (startParam) {
const refUser = await User.findOne({ telegramId: startParam });
if (refUser) {
refUser.referralCount += 1;
refUser.referralEarnings += 0.25;
refUser.balance += 0.25;
await refUser.save();
}
}
}
res.json(user);
} catch(err) {
res.status(500).json({error: err.message});
}
});


// Get user by Telegram ID
router.get('/:telegramId', async (req, res) => {
try {
const user = await User.findOne({ telegramId: req.params.telegramId });
res.json(user);
} catch(err) {
res.status(500).json({error: err.message});
}
});


// Update user (balance, todayAds)
router.put('/:telegramId', async (req, res) => {
try {
const updates = req.body;
const user = await User.findOneAndUpdate({ telegramId: req.params.telegramId }, updates, { new: true });
res.json(user);
} catch(err) {
res.status(500).json({error: err.message});
}
});


export default router;