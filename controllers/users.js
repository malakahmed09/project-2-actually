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

module.exports = {showProfile}