const Item = require('../models/item')

// display all items 
let index = async (req, res) => {
    const allItems = await Item.find()
    res.render('items/index.ejs', {
        allItems: allItems
    })
}

module.exports = { index }