const User = require('../models/user')
const bcrypt = require('bcrypt')

let home = (req, res) => {
    res.render('home.ejs',)
}

let signUp = (req, res) => {
    res.render('auth/sign-up.ejs', {
        title: 'Sign Up'
    })
}

let signUpForm = async (req, res) => {

    try {

        // Check if the username already exists
        const userInDatabase = await User.findOne({
            username: req.body.username
        })

        if (userInDatabase) {
            return res.render('error.ejs', {
                message: 'Username already taken.'
            })
        }

        // Check if the email already exists
        const emailInDatabase = await User.findOne({
            email: req.body.email
        })

        if (emailInDatabase) {
            return res.render('error.ejs', {
                message: 'Email already registered.'
            })
        }

        // Check if the passwords match
        if (req.body.password !== req.body.confirmPassword) {
            return res.render('error.ejs', {
                message: 'Password and Confirm Password must match!'
            })
        }

        // Hash the password
        const hashedPassword = bcrypt.hashSync(req.body.password, 10)

        // Create a new user
        const createdUser = await User.create({
            fullName: req.body.fullName,
            username: req.body.username,
            email: req.body.email,
            phoneNumber: req.body.phoneNumber,
            area: req.body.area,
            password: hashedPassword
        })

        // Store the user in the session
        req.session.user = {
            username: createdUser.username,
            _id: createdUser._id
        }

        req.session.save(() => {
            res.redirect("/")
        })

    } catch (error) {

        res.status(500).render('error.ejs', {
            message: 'Unable to create your account. Please try again.'
        })

    }
}
let signIn = (req, res) => {
    res.render('auth/sign-in.ejs', {
        title: 'Sign In'
    })
}

let signInForm = async (req, res) => {
    const userInDatabase = await User.findOne({ username: req.body.username })
    if (!userInDatabase) {
        return res.render('error.ejs', { message: 'Login failed. Please try again.' })
    }

    const validPassword = bcrypt.compareSync(
        req.body.password,
        userInDatabase.password
    )
    if (!validPassword) {
        return res.render('error.ejs', { message: 'Login failed. Please try again.' })
    }

    req.session.user = {
        username: userInDatabase.username,
        _id: userInDatabase._id
    }

    req.session.save(() => {
        res.redirect("/");
    });
}

let signOut = (req, res) => {
    req.session.destroy();
    res.redirect("/");
}

let showDashboard = (req, res) => {
    res.render('dashboard.ejs')
}
module.exports = {
    home, signUp, signUpForm, signIn, signInForm, signOut, showDashboard
}