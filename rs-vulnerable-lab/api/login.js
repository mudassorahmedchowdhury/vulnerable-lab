module.exports = (req, res) => {
  res.setHeader('Set-Cookie', 'auth=admin-token; Path=/; SameSite=None');
  res.status(200).json({ ok: true, role: 'admin', note: 'Fake login endpoint for QA only' });
};
