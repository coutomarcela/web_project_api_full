// importação do roteador do express
const router = require("express").Router();

// importação das funções do controlador
const {
  getCards,
  newCard,
  deleteCard,
  likeCard,
  dislikeCard,
} = require("../controllers/cards");

const { authorization } = require("../middlewares/auth");

const {
  validateCardBody,
  validateCardDeletion,
  validateCardLike,
  validateCardDislike,
} = require("../middlewares/validation");

// rota all cards
router.get("/", getCards);

// validar as rotas daqui pra baixo no arquivo validation.js
// rota new card
router.post("/", authorization, validateCardBody, newCard);

// rota delete card by id
router.delete("/:cardId", authorization, validateCardDeletion, deleteCard);

router.put("/:cardId/likes", authorization, validateCardLike, likeCard);

router.delete(
  "/:cardId/likes",
  authorization,
  validateCardDislike,
  dislikeCard,
);

module.exports = router;
