import mongoose from "mongoose";

const memberSchema = mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  year: {
    type: Number,
    min: 1,
    max: 4,
    required: true,
  },
  position: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  social: {
    type: String,
  },
});

const Member = new mongoose.model("Member", memberSchema);

export default Member;
