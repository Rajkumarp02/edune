const sendToken = (user,status,res) => {
    const token = user.getJwtToken();

    const options = {
        httpOnly:true,
        secure:true,
        sameSite:"none",
    }

    res.status(status).cookie("token", token).json({
        success: true,
        user,
        token
    })
}

module.exports = sendToken;