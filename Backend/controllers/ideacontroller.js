const Idea = require("../models/Idea");

const createIdea = async (req, res) => {

  try {
    const idea = await Idea.create(req.body);

    res.status(201).json(idea);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });

  }

};

const getIdeas = async (req, res) => {
  try {
    const ideas = await Idea.find();
    res.json(ideas);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });

  }
}
module.exports = {
  createIdea,
  getIdeas
};