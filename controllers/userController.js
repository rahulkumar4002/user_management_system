const User = require('../models/User');

// ===============================
// GET: All Users (Render View)
// ===============================
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({ raw: true });
    res.render('users/index', { users });
  } catch (error) {
    console.error(error);
    res.status(500).send('Error fetching users');
  }
};


// ===============================
// POST: Add User
// ===============================
exports.addUser = async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.redirect('/');
    }

    await User.create({ name, email });
    res.redirect('/');
  } catch (error) {
    console.error(error);
    res.status(500).send('Error creating user');
  }
};

// ===============================
// DELETE: User
// ===============================
exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    await User.destroy({ where: { id } });
    res.redirect('/');
  } catch (error) {
    console.error(error);
    res.status(500).send('Error deleting user');
  }
};
