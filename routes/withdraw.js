import express from 'express';
import Withdraw from '../models/Withdraw.js';
import User from '../models/user.js';
const router = express.Router();


// Create withdraw request
router.post('/', async (req, res) => {
const { telegramId, amount, address } = req.body;
try {
const user = await User.findOne({ telegramId });
if (!user) return res.status(404).json({error: 'User not found'});
if (user.balance < amount) return res.status(400).json({error: 'Insufficient balance'});


const withdraw = new Withdraw({ userId: user._id, amount, address });
await withdraw.save();


user.balance -= amount;
user.withdrawRequests.push({ amount, address, status: 'pending', createdAt: new Date() });
await user.save();


res.json({message: 'Withdraw request created', withdraw});
} catch(err) {
res.status(500).json({error: err.message});
}
});


// Get all withdraw requests (Admin)
router.get('/', async (req, res) => {
try {
const all = await Withdraw.find().populate('userId', 'telegramId name');
res.json(all);
} catch(err) {
res.status(500).json({error: err.message});
}
});


// Update withdraw status (approve/reject)
router.put('/:id', async (req, res) => {
try {
const { status } = req.body;
const withdraw = await Withdraw.findByIdAndUpdate(req.params.id, { status }, { new: true });
res.json(withdraw);
} catch(err) {
res.status(500).json({error: err.message});
}
});


export default router;