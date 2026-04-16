import mongoose from 'mongoose';

const shopSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: [true, 'Shop name is required'],
    trim: true 
  },
  address: { 
    type: String,
    required: [true, 'Address is required']
  },
  location: {
    type: { 
      type: String, 
      enum: ['Point'], 
      required: true,
      default: 'Point'
    },
    coordinates: { 
      type: [Number], 
      required: true 
    } // Format: [longitude, latitude]
  },
  openingHours: { type: String },
  priceRange: { type: String }, // e.g. "₦500-₦2000"
  rating: { 
    type: Number, 
    default: 0,
    min: 0,
    max: 5
  },
  
  // Inventory tracking for Malaria treatments
  stock: [{
    drugName: { type: String, required: true }, // e.g. 'Coartem', 'Artemether'
    inStock: { type: Boolean, default: true },
    lastUpdated: { type: Date, default: Date.now }
  }]
}, {
  timestamps: true
});

// Geospatial Index for "Near Me" queries
shopSchema.index({ location: '2dsphere' });

export default mongoose.model('Shop', shopSchema);