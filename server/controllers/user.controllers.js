import User from "../model/schema.js";
import { Op } from "sequelize";
import bcrypt from "bcrypt";

export const createUser = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const existUser = await User.findOne({
      where: {
        [Op.or]: [{ email }, { name }],
      },
    });
    if (existUser) {
      return res.status(400).json({ error: "user already registered" });
    }
    const user = await User.create({ name, email, password });
    res.status(201).json(user);
  } catch (error) {
    console.log("faild to post user", error);
    res.status(500).json({ error: "Error creating user!" });
  }
};

export const loginUser = async (req, res) => {
  const { name, password } = req.body;

  try {
    const user = await User.findOne({
      where: { name },
    });

    if (!user) {
      return res.status(400).json({ error: "user not found" });
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(400).json({ error: "Incorrect password" });
    }
    res.json({ message: "login successfuly", user });
  } catch (error) {
    console.log("login error", error);
    res.status(500).json({ error: "Error login in!" });
  }
};
