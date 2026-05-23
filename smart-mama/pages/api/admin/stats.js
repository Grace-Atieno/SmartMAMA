import connect from '../../../../lib/mongoose';
import User from '../../../../models/User';
import Consultation from '../../../../models/Consultation';
import { getUserFromReq } from '../../../../utils/auth';

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).end();
  const user = getUserFromReq(req);
  if (!user) return res.status(401).json({ message: 'Unauthorized' });
  if (user.role !== 'admin') return res.status(403).json({ message: 'Access denied' });
  try {
    await connect();
    const totalUsers = await User.countDocuments({ role: 'mama' });
    const totalConsultations = await Consultation.countDocuments();
    const pending = await Consultation.countDocuments({ status: 'pending' });
    const confirmed = await Consultation.countDocuments({ status: 'confirmed' });
    const completed = await Consultation.countDocuments({ status: 'completed' });
    res.json({ totalUsers, totalConsultations, pending, confirmed, completed });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}
