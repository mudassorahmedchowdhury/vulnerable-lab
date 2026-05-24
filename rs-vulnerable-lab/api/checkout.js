module.exports = (req, res) => {
  res.status(200).json({ ok: false, note: 'Payment blocked. No data stored or sent.' });
};
