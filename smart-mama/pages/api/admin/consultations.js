import connect from '../../../../lib/mongoose';
import { getUserFromReq } from '../../../../utils/auth';
import Consultation from '../../../../models/Consultation';

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).end();
  const user = getUserFromReq(req);
  if (!user) return res.status(401).json({ message: 'Unauthorized' });
  if (user.role !== 'admin') return res.status(403).json({ message: 'Access denied' });
  try {
    await connect();
    const consultations = await Consultation.find().populate('user', 'name email phone').sort({ createdAt: -1 });
    res.json(consultations);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}
