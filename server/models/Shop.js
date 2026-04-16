import mongoose from 'mongoose';

const shopSchema = new mongoose.Schema(
  {
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: {
      type: String,
      required: [true, 'Shop name is required'],
      trim: true,
    },
    address: {
      type: String,
      required: [true, 'Address is required'],
    },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number],
        default: [0, 0],
      },
    },
    openingHours: {
      type: String,
      default: '',
    },
    priceRange: {
      type: String,
      default: '',
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    ratingCount: {
      type: Number,
      default: 0,
    },
    shopType: {
      type: String,
      enum: ['pharmacist', 'chemist'],
      required: true,
    },
    licenseNumber: {
      type: String,
      default: '',
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    inventory: [
      {
        drugName: {
          type: String,
          required: true,
        },
        inStock: {
          type: Boolean,
          default: null,
        },
        lastUpdated: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    profileViews: {
      type: Number,
      default: 0,
    },
    weeklyViews: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// Geospatial index
shopSchema.index({ location: '2dsphere' });

const Shop = mongoose.models.Shop || mongoose.model('Shop', shopSchema);
export default Shop;
