import connect from '../../../../lib/mongoose';
import User from '../../../../models/User';
import { getUserFromReq } from '../../../../utils/auth';

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).end();
  const user = getUserFromReq(req);
  if (!user) return res.status(401).json({ message: 'Unauthorized' });
  if (user.role !== 'admin') return res.status(403).json({ message: 'Access denied' });
  try {
    await connect();
    const users = await User.find({ role: 'mama' }).select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}
