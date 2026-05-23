import connect from '../../../../lib/mongoose';
import User from '../../../../models/User';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { email, secret } = req.body;
  if (!email || !secret) return res.status(400).json({ message: 'Missing fields' });
  try {
    if (secret !== process.env.ADMIN_SECRET) return res.status(403).json({ message: 'Invalid secret' });
    await connect();
    const user = await User.findOneAndUpdate({ email }, { role: 'admin' }, { new: true });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ message: `${user.name} is now an admin`, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}
