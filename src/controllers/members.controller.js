import Member from "../models/members.model.js";

export const getAllMembers = async (req, res) => {
  const members = await Member.find();
  res.status(200).json(members);
};

export const createMember = async (req, res) => {
  const { name, year, position, image, social = "" } = req.body;

  if (!name || !year || !position) {
    res.status(400);
    throw new Error("Name, year, and position are required!");
  }

  const member = await Member.create({
    name,
    year,
    position,
    image,
    social,
  });
  res.status(201).json({
    message: "Member created successfully!",
    member,
  });
};

export const updateMember = async (req, res) => {
  const updatedMember = await Member.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true },
  );

  if (!updatedMember) {
    res.status(404);
    throw new Error("Member not found!");
  }

  res.status(200).json({
    message: "Member updated successfully!",
    updatedMember,
  });
};

export const deleteMember = async (req, res) => {
  const deletedMember = await Member.findByIdAndDelete(req.params.id);

  if (!deletedMember) {
    res.status(404);
    throw new Error("Member not found!");
  }

  res.status(200).json({ message: "Member deleted successfully!" });
};
