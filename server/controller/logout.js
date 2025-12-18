async function logout(req,res){
    try {
        const cookieOption = {
            httpOnly:true,
            secure:process.env.NODE_ENV ==='production',
            sameSite:process.env.NODE_ENV ==='production' ? 'none' :'strict',
        }
        return res.clearCookie('token','',cookieOption).status(200).json({
            message:"sesson out",
            success:true
        })
    } catch (error) {
        return res.status(500).json({
            message:error.message || error,
            error:true
        })
    }
}

module.exports=logout