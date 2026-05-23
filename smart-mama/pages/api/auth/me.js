import connect from '../../../../lib/mongoose';
import { getUserFromReq } from '../../../../utils/auth';
import User from '../../../../models/User';

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).end();
  const user = getUserFromReq(req);
  if (!user) return res.status(401).json({ message: 'Unauthorized' });
  try {
    await connect();
    const dbUser = await User.findById(user.id).select('-password');
    res.json(dbUser);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}
