const { User } = require("../models/index.model");

exports.signup = async (req, res) => {
  try {
    const exists = await User.findOne({ where: { email: req.body.email } });
    if (exists) return res.json({ message: "Email already exists" });

    await User.build(req.body).save();
    res.json({ message: "User added successfully" });
  } catch (err) {
    res.json({ error: err.message });
  }
};

exports.upsertUser = async (req, res) => {
  await User.upsert(req.body, { validate: false });
  res.json({ message: "User created or updated successfully" });
};

exports.getByEmail = async (req, res) => {
  const user = await User.findOne({ where: { email: req.query.email } });
  user ? res.json(user) : res.json({ message: "no user found" });
};

exports.getById = async (req, res) => {
  const user = await User.findByPk(req.params.id, {
    attributes: { exclude: ["role"] }
  });
  user ? res.json(user) : res.json({ message: "no user found" });
};
