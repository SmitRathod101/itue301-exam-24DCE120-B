
const path = require("path");

require("dotenv").config({
  path: path.join(__dirname, "..", ".env")
});

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const connectDB = require("../config/db");
const Hub = require("../models/Hub");
const Customer = require("../models/Customer");

const seedData = async () => {
  try {
    await connectDB();

    const hubs = [
      {
        name: "Mumbai Central Hub",
        city: "Mumbai",
        pincode: "400001",
        isOperational: true
      },
      {
        name: "Pune Distribution Hub",
        city: "Pune",
        pincode: "411001",
        isOperational: true
      },
      {
        name: "Ahmedabad Regional Hub",
        city: "Ahmedabad",
        pincode: "380001",
        isOperational: false
      }
    ];

    for (const hub of hubs) {
      await Hub.findOneAndUpdate(
        { name: hub.name },
        { $set: hub },
        {
          upsert: true,
          returnDocument: "after",
          runValidators: true
        }
      );
    }

    console.log("Sample hubs added successfully");

    const agentEmail = process.env.SEED_AGENT_EMAIL;
    const agentPassword = process.env.SEED_AGENT_PASSWORD;

    if (!agentEmail || !agentPassword || agentPassword.length < 8) {
      throw new Error(
        "Set SEED_AGENT_EMAIL and SEED_AGENT_PASSWORD (minimum 8 characters) in backend/.env"
      );
    }

    const hashedPassword = await bcrypt.hash(agentPassword, 10);

    await Customer.findOneAndUpdate(
      { email: agentEmail.toLowerCase() },
      {
        $set: {
          name: "SwiftParcel Agent",
          email: agentEmail.toLowerCase(),
          password: hashedPassword,
          role: "agent"
        }
      },
      {
        upsert: true,
        returnDocument: "after",
        runValidators: true
      }
    );

    console.log("Agent account created or updated successfully");
    console.log("Seed operation completed");
  } catch (error) {
    console.error("Seed failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedData();
