import User from '../models/User.js';
import jwt from 'jsonwebtoken';

const generateToken = (id, role, rememberMe = false) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET || 'fallback_secret', {
    expiresIn: rememberMe ? '7d' : '1d'
  });
};

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ success: false, error: 'Email already in use' });

    const user = await User.create({ name, email, password, role: 'customer' });
    const token = generateToken(user._id, user.role);

    res.status(201).json({ success: true, token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password, rememberMe, requestedRole } = req.body;
    const user = await User.findOne({ email }).select('+password');
    
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ success: false, error: 'Invalid email or password' });
    }

    if (requestedRole && requestedRole !== user.role) {
      return res.status(403).json({ success: false, error: `Access denied. You are not an ${requestedRole}.` });
    }

    const token = generateToken(user._id, user.role, rememberMe);
    res.status(200).json({ success: true, token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};