import { Schema, model } from 'mongoose';
import { randomBytes } from 'crypto';

const userSchema = new Schema(
  {
    companyName: {
      type: String,
      required: true,
    },

    mainCategory: {
      type: String,
      required: true,
    },

    placeKey: {
      type: String,
      required: true,
    },

    categories: [String],

    keywords: [String],

    languages: {
      type: [String],
      default: ['English'],
    },

    planId: {
      type: Schema.Types.ObjectId,
      ref: 'plan',
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    companyId: {
      type: String,
      default: () => randomBytes(8).toString('hex'),
      unique: true,
    },
  },
  { timestamps: true },
);

const User = model('user', userSchema);

export default User;
