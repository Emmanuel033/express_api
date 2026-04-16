export async function validateToken(req,res,next) {
    const token = req.headers['token']
    try {
        if(!token)
       if(token === "1234"){
        console.log('middleware is running')
        next()
       } 
    } catch (error) {
       res.status(400).send("Unauthorized") 
    }
}