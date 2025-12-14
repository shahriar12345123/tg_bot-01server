import mongoose from 'mongoose';


const withdrawSchema = new mongoose.Schema({
userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
amount: Number,
address: String,
status: { type: String, default: 'pending' },
createdAt: { type: Date, default: Date.now }
});


export default mongoose.model('Withdraw', withdrawSchema);