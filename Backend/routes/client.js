const express = require("express")
const router = express.Router()
const clientController = require("../controller/client")
const protect = require("../middlewares/authMiddleware")

router.route("/client")
.get(protect,clientController.getClient)
.post(protect,clientController.createClient);
router.route("/client/:id")
.get(protect, clientController.getSingleClient)
.put(protect,clientController.updateClient)
.delete(protect,clientController.deleteClient);
module.exports = router;