const getCartForUser = (req, res) => {
    res.send(`Fetching cart for user with id: ${req.params.userId}`);
}

const addProductToCart = (req,res) => {
    res.send(`Adding product  to the cart for user with id: ${req.params.userId}`);
}

module.exports = {
    getCartForUser,
    addProductToCart
}   