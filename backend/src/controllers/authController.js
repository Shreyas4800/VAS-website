const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { AppError } = require('../middleware/errors');
const { issueSession, clearSession, publicUser } = require('../services/session');

async function register(req, res) {
  const passwordHash = await bcrypt.hash(req.body.password, 12);
  const user = await User.create({
    name: req.body.name,
    email: req.body.email,
    passwordHash,
    role: 'user',
  });

  issueSession(user, res);
  return res.status(201).json({ data: { user: publicUser(user) } });
}

async function authenticateCredentials(email, password, requiredRole) {
  const user = await User.findOne({ email }).select('+passwordHash');
  const passwordMatches = user && await bcrypt.compare(password, user.passwordHash);

  if (!passwordMatches || (requiredRole && user.role !== requiredRole)) {
    throw new AppError(401, 'Email or password is incorrect', 'INVALID_CREDENTIALS');
  }

  return user;
}

async function login(req, res) {
  const user = await authenticateCredentials(req.body.email, req.body.password);

  issueSession(user, res);
  return res.json({ data: { user: publicUser(user) } });
}

async function adminLogin(req, res) {
  const user = await authenticateCredentials(req.body.email, req.body.password, 'admin');

  issueSession(user, res);
  return res.json({ data: { user: publicUser(user) } });
}

async function me(req, res) {
  const user = await User.findById(req.user.id).populate({ path: 'savedProducts', select: '_id' });
  return res.json({ data: { user: publicUser(user) } });
}

async function logout(req, res) {
  clearSession(res);
  return res.json({ data: { message: 'Signed out successfully' } });
}

module.exports = { register, login, adminLogin, me, logout };
