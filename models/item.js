const mongoose= require('mongoose')

const itemSchema = new mongoose.Schema ({
    
    name: {
        type: String,
        required: true
    }, 
    description: {
        type: String,
        required: true
    }, 
    category: {
        type: String,
        required: true
    }, 
    condition: {
        type: String,
        enum: ['New', 'Like New', 'Good', 'Fair'],
        required: true
    }, 
    offerType: {
        type: String,
        enum: ['Sale', 'Donation'],
        required: true
    }, 
    price: {
        type: Number,
        default: 0,
        min: 0
    }, 
    imgeUrl: {
        type: String
    }, 
    availability: {
        type: String,
        enum: ['Available', 'Reserved', 'Sold', 'Donated'],
        default: 'Available'
    }, 
    postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
}

}, { timestamps: true }) 

const Item = mongoose.model('Item', itemSchema)

module.exports = Item