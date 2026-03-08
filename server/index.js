import "./config/envConfig.js"
import {app} from "./app.js"
import {connectDb} from "./config/db.js"

connectDb()
.then(() => {
    app.listen(process.env.PORT)
})
.catch((e) => {
    console.log(`Error Occured in index.js = ${e}`)
})

