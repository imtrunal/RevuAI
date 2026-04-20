import Plan from '../models/Plan.js';
import Admin from '../models/Admin.js';
import bcrypt from 'bcrypt';

const plans = [
  {
    name: 'Normal',
  },
  {
    name: 'Standard',
  },
];

const admin = {
  mobile: '9000000001',
  password: await bcrypt.hash('Super1', 10),
};

export const seedPlans = async () => {
  try {
    for (const plan of plans) {
      const existingPlan = await Plan.findOne({ name: plan.name });

      if (existingPlan) {
        continue;
      }

      const newPlan = new Plan(plan);
      await newPlan.save();
      console.log(`Plan created: ${plan.name}`);
    }
  } catch (error) {
    console.error('Seeder error:', error);
  }
};

export const seedAdmin = async () => {
  try {
    const existingAdmin = await Admin.findOne({ mobile: admin.mobile });

    if (existingAdmin) {
      return;
    }

    const newAdmin = new Admin(admin);
    await newAdmin.save();
    console.log('Admin seeding completed');
  } catch (error) {
    console.error('Seeder error:', error);
  }
};