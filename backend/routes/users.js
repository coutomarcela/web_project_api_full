const router = require("express").Router();

const {
  validateUserBody,
  validateLogin,
  validateAvatar,
  validateEditProfile,
} = require("../middlewares/validation.js");

const {
  getUsers,
  newUser,
  editProfile,
  editAvatar,
  login,
  getMyUser,
} = require("../controllers/users");

const { authorization } = require("../middlewares/auth.js");

// rota all users
router.get("", getUsers);

// rota obtenção de dados do user
router.get("/me", authorization, getMyUser);

// rota new user
router.post("/register", validateUserBody, newUser);

// rota login
router.post("/login", validateLogin, login);

// rota atualizar perfil
router.patch("/me", validateEditProfile, authorization, editProfile);

// rota atualizar avatar
router.patch("/me/avatar", validateAvatar, authorization, editAvatar);

module.exports = router;
