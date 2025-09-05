import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { config } from '../config.js';

const sign = (user) =>
  jwt.sign({ id: user._id, role: user.role }, config.jwtSecret, { expiresIn: config.jwtExpires });

export const register = async (req, res) => {
  const { name, email, password, age, gender, interests, location, role, adminSecret } = req.body;

  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ message: 'Email already registered' });

  const user = await User.create({
    name, email, password, age, gender, interests, location, role: 'user'
  });

  const adminExists = await User.exists({ role: 'admin' });
  if (!adminExists) {
    user.role = 'admin';
    await user.save();
  } else if (role === 'admin') {
    if (adminSecret !== '2764') return res.status(403).json({ message: 'Invalid admin password' });
    user.role = 'admin';
    await user.save();
  }

  const token = sign(user);
  return res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password))) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }
  const token = sign(user);
  return res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
};