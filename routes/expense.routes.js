const router = require('express').Router()
const isAuth = require('../config/auth')
const expenseController = require('../controllers/expense.controller')

router.get('/', isAuth, expenseController.list)
router.get('/:id', isAuth, expenseController.getById)
router.post('/', isAuth, expenseController.create)
router.put('/:id', isAuth, expenseController.update)
router.delete('/:id', isAuth, expenseController.remove)

module.exports = router
