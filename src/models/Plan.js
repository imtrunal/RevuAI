import { Schema, model } from 'mongoose';

const planSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },

    hasCategories: {
      type: Boolean,
      required: true,
    },

    hasKeywords: {
      type: Boolean,
      required: true,
    },
  },
  { timestamps: true },
);

const Plan = model('plan', planSchema);

export default Plan;
