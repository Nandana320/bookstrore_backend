// import the express
const express = require("express")

// import userController
const UserController = require('./controller/userController')

// import bookController
const bookController = require('./controller/bookController')

const jwtMiddleware = require("./middleware/jwtMiddleware")

// import multerconfig
const multerConfig = require('./middleware/MulterMiddleware')
const jwtAdminMiddleware = require("./middleware/jwtAdminMiddleware")


// create an instance
const route = new express.Router()

// path for register...
route.post('/register', UserController.registerController)

// path for login...
route.post('/login', UserController.loginController)


// path for google login...
route.post('/google-login', UserController.googleLoginController)

// path for get home books.
route.get('/all-home-book', bookController.getHomeBookController)





// ------------------------user------------------------


// path for add book...
route.post('/add-book', jwtMiddleware, multerConfig.array("uploadImages", 3), bookController.addBookController)


// path for all books...
route.get('/all-book', jwtMiddleware, bookController.getAllBookController)

// path for view a book...
route.get('/view-book/:id', bookController.getABookController)

// ----------------------------------admin----------------------------

// path for all books...
route.get('/admin-all-books', jwtAdminMiddleware, bookController.getAllBookAdminController)

// path for admin books.
route.put('/approve-books', jwtMiddleware, bookController.approveBookController)

// path for admin all users...
route.get('/all-users', jwtMiddleware, UserController.getAllUsersController)


// path for update admin users
route.put('/profile-update', jwtAdminMiddleware, multerConfig.single("profile"),UserController.editAdminProfileController)


// path for update userss..
route.put('/user-profile-update',jwtMiddleware,multerConfig.single("profile"),UserController.editUserProfileController)

// path for get all user books
route.get('/user-books',jwtMiddleware,bookController.getAllUserBookController)

// path for get all user brought books
route.get('/user-brought-books',jwtMiddleware,bookController.getAllUserBroughtBookController)


// path for delete user books
route.delete('/delete-user-books/:id',bookController.deleteUserBookController)


// path for deleted user books...
route.put('/make-payment',jwtMiddleware,bookController.makePaymentController)




// routes export
module.exports = route