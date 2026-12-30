const User = require('../models/user')

// serch for the user by id and return all info without password
let showProfile = async (req, res) => {
    const currentUser = await User.findById(
        req.session.user._id 
    ).select('-password')

    if(!currentUser) { 
        return res.render('error.ejs', { message: 'User not found.' })
    }

    res.render('users/profile.ejs', { 
        currentUser: currentUser
    })
}

// edit profile 
let editProfile = async (req, res) => {
      const currentUser = await User.findById(
        req.session.user._id 
    ).select('-password')

    if(!currentUser) { 
        return res.render('error.ejs', { message: 'User not found.' })
    }

    res.render('users/edit.ejs', { 
        currentUser: currentUser
    })
}

// update profile 
let updateProfile = async (req, res) => {

    // Check if the username belongs to another user
    const userInDatabase = await User.findOne({
        username: req.body.username
    })

    if (userInDatabase && !userInDatabase._id.equals(req.session.user._id)) {
        return res.render('error.ejs', {
            message: 'Username already taken.'
        })
    }

    // Check if the email belongs to another user
    const emailInDatabase = await User.findOne({
        email: req.body.email
    })

    if (emailInDatabase && !emailInDatabase._id.equals(req.session.user._id)) {
        return res.render('error.ejs', {
            message: 'Email already registered.'
        })
    }

    // Update the user's information
    const updatedUser = await User.findByIdAndUpdate(
        req.session.user._id,
        {
            fullName: req.body.fullName,
            username: req.body.username,
            email: req.body.email,
            phoneNumber: req.body.phoneNumber,
            area: req.body.area,
        }, { new: true, runValidators: true } )

    if (!updatedUser) {
        return res.render('error.ejs', {
            message: 'User not found.'
        })
    }

    // Update the username in the session
    req.session.user.username = updatedUser.username

    req.session.save(() => {
        res.redirect('/profile')
    })

}

module.exports = {showProfile, editProfile, updateProfile }