const { AppDataSource } = require("../config/data-source");

function getUsers() {
  return async (req, res, next) => {
    try {
      const userRepo = AppDataSource.getRepository("User");
      const users = await userRepo.find();
      res.json(users);
    } catch (err) {
      next(err);
    }
  };
}

function createUser() {
  return async (req, res, next) => {
    try {
      const { name, email } = req.body;
      const userRepo = AppDataSource.getRepository("User");

      const newUser = userRepo.create({ name, email });
      await userRepo.save(newUser);

      res.status(201).json(newUser);
    } catch (err) {
      next(err);
    }
  };
}

module.exports = {
  getUsers: getUsers(),
  createUser: createUser(),
};
