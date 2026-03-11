import Testimonial from "../models/testimonials.model.js";

export const getAllTestimonials = async (req, res) => {
  const testimonials = await Testimonial.find();
  res.status(200).json(testimonials);
};

export const createTestimonial = async (req, res) => {
  const { name, content, profileImage } = req.body;

  if (!name || !content || !profileImage) {
    res.status(400);
    throw new Error("Name, content, and profile image are required!");
  }

  const testimonial = await Testimonial.create({
    name,
    content,
    profileImage,
  });
  res.status(201).json({
    message: "Testimonial created successfully!",
    testimonial,
  });
};

export const updateTestimonial = async (req, res) => {
  const updatedTestimonial = await Testimonial.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true },
  );

  if (!updatedTestimonial) {
    res.status(404);
    throw new Error("Testimonial not found!");
  }

  res.status(200).json({
    message: "Testimonial updated successfully!",
    updatedTestimonial,
  });
};

export const deleteTestimonial = async (req, res) => {
  const deletedTestimonial = await Testimonial.findByIdAndDelete(req.params.id);

  if (!deletedTestimonial) {
    res.status(404);
    throw new Error("Testimonial not found!");
  }

  res.status(200).json({ message: "Testimonial deleted successfully!" });
};
