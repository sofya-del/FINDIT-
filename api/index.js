
import mockAnnouncements from '../constants/data.js';

export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');

  if (req.method === 'GET') {
    return res.status(200).json({
      success: true,
      message: 'FINDIT API работает',
      announcements: mockAnnouncements,
    });
  }

  return res.status(405).json({
    success: false,
    message: 'Метод не поддерживается',
  });
}
