import mongoose from 'mongoose';


const userSchema = new mongoose.Schema({
telegramId: { type: Number, unique: true },
name: String,
balance: { type: Number, default: 0 },
todayAds: { type: Number, default: 0 },
referralCount: { type: Number, default: 0 },
referralEarnings: { type: Number, default: 0 },
withdrawRequests: [{ amount: Number, address: String, status: String, createdAt: Date }],
lastVisitDate: String
});


export default mongoose.model('User', userSchema);