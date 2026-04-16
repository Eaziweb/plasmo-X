// models/Fact.js
import mongoose from 'mongoose';

const factSchema = new mongoose.Schema({
  content: { type: String, required: true },
  category: {
    type: String,
    enum: ['General', 'Prevention', 'Treatment', 'Symptoms', 'Statistics'],
    default: 'General'
  },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.models.Fact || mongoose.model('Fact', factSchema);