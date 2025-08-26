import { Counter } from "../models/counter.js";

export const getNextSequence = async (counterName) => {
    const counter = await Counter.findOneAndUpdate(
        { id: counterName },             // Match the counter by name
        { $inc: { seq: 1 } },            // Increment the sequence
        { new: true, upsert: true }      // Create the counter if it doesn't exist
    );
    return counter.seq;                  // Return the updated sequence value
};
