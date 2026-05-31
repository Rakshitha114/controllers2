const getAllUsers = (req,res) =>{
    res.send('Fetching all users');
}

const addUser =(req,res) =>{
    res.send('Adding a new user');
}

const getUserId = (req,res) =>{
    res.send(`Fetching user with id: ${req.params.id}`);
}

module.exports = {
    getAllUsers,
    addUser,
    getUserId
}