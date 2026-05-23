import jwt from 'jsonwebtoken';
import connect from '../lib/mongoose';
import User from '../models/User';

export function getUserFromReq(req) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) return null;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return decoded.user;
  } catch (err) {
    return null;
  }
}

export async function getFullUser(req) {
  const user = getUserFromReq(req);
  if (!user) return null;
  await connect();
  const dbUser = await User.findById(user.id).select('-password');
  return dbUser;
}
