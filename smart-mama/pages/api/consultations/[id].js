import connect from '../../../../lib/mongoose';
import { getUserFromReq } from '../../../../utils/auth';
import Consultation from '../../../../models/Consultation';

export default async function handler(req, res) {
  const {
    query: { id },
    method,
  } = req;
  const user = getUserFromReq(req);
  if (!user) return res.status(401).json({ message: 'Unauthorized' });
  try {
    await connect();
    if (method === 'PUT') {
      // allow admin to update status
      if (user.role !== 'admin') return res.status(403).json({ message: 'Access denied' });
      const updated = await Consultation.findByIdAndUpdate(id, { status: req.body.status }, { new: true }).populate('user', 'name email phone');
      if (!updated) return res.status(404).json({ message: 'Not found' });
      return res.json(updated);
    }
    if (method === 'DELETE') {
      // allow admin or owner
      const cons = await Consultation.findById(id);
      if (!cons) return res.status(404).json({ message: 'Not found' });
      if (user.role !== 'admin' && cons.user.toString() !== user.id) return res.status(403).json({ message: 'Access denied' });
      await Consultation.findByIdAndDelete(id);
      return res.json({ message: 'Deleted' });
    }
    res.status(405).end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}
