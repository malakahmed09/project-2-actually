const Item = require('../models/item')

// display all items 
let index = async (req, res) => {
    const allItems = await Item.find()
    res.render('items/index.ejs', {
        allItems: allItems
    })
}

// display new item form 
let newItem = (req, res) => {
    res.render('items/new.ejs')
}

//create new item 
let create = async (req, res) => {
    // Set the price for donation items
    if (req.body.offerType === 'Donation') {
        req.body.price = 0
    }

    // Validate the price for sale items
    if (req.body.offerType === 'Sale') {

        if (!req.body.price || Number(req.body.price) <= 0 ||
            !Number.isFinite(Number(req.body.price))) {

            return res.render('error.ejs', {
                message: 'Please enter a valid price for the item.'
            })
        }
    }

    // Create the item and connect it to the signed-in user
    await Item.create({
        name: req.body.name,
        description: req.body.description,
        category: req.body.category,
        condition: req.body.condition,
        offerType: req.body.offerType,
        price: req.body.price,
        imageUrl: req.body.imageUrl,
        area: req.body.area,
        postedBy: req.session.user._id
    })
    res.redirect('/items')
}

module.exports = { index, newItem, create}