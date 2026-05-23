import connect from '../../../../lib/mongoose';
import { getUserFromReq } from '../../../../utils/auth';
import Consultation from '../../../../models/Consultation';

export default async function handler(req, res) {
  const user = getUserFromReq(req);
  if (!user) return res.status(401).json({ message: 'Unauthorized' });
  try {
    await connect();
    if (req.method === 'POST') {
      const { name, phone, email, message } = req.body;
      const consultation = await Consultation.create({ user: user.id, name, phone, email, message });
      return res.status(201).json({ message: 'Booked successfully', consultation });
    }
    if (req.method === 'GET') {
      const consultations = await Consultation.find({ user: user.id }).sort({ createdAt: -1 });
      return res.json(consultations);
    }
    res.status(405).end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}
