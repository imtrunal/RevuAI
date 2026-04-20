import { Schema, model } from 'mongoose';

const adminSchema = new Schema(
  {
    mobile: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

const Admin = model('admin', adminSchema);

export default Admin;
