module.exports = (req, res) => {
  res.status(200).json([
    { id: 1, email: 'admin@demo-corp.test', role: 'admin' },
    { id: 2, email: 'qa.user@demo-corp.test', role: 'user' }
  ]);
};
