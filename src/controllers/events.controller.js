import Event from "../models/events.model.js";

export const getAllEvents = async (req, res) => {
  const events = await Event.find();
  res.status(200).json(events);
};

export const getEventById = async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) {
    res.status(404);
    throw new Error("Event not found!");
  }
  res.status(200).json(event);
};

export const createEvent = async (req, res) => {
  const { name, description, bannerImage, registrationLink = "" } = req.body;
  if (!name || !description || !bannerImage) {
    res.status(400);
    throw new Error("Name, description, and bannerImage are required!");
  }

  const event = await Event.create({
    name,
    description,
    bannerImage,
    registrationLink,
  });
  res.status(201).json({
    message: "Event created successfully!",
    event,
  });
};

export const updateEvent = async (req, res) => {
  const updatedEvent = await Event.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!updatedEvent) {
    res.status(404);
    throw new Error("Event not found!");
  }

  res.status(200).json({
    message: "Event updated successfully!",
    updatedEvent,
  });
};

export const deleteEvent = async (req, res) => {
  const deletedEvent = await Event.findByIdAndDelete(req.params.id);

  if (!deletedEvent) {
    res.status(404);
    throw new Error("Event not found!");
  }

  res.status(200).json({ message: "Event deleted successfully!" });
};
