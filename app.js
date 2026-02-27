require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const taskRoutes = require("./routes/taskRoutes");

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3000;


// Bug:  there was no dotenv file and no DB_URL variable in it

 // Fix:i added a .env file with the DB_URL variable 
 // and set it to mongodb://localhost:27017/myapp
 // and i Refactor the connectDB function to use async/await. 





async function connectDB() {
try { await mongoose.connect(process.env.DB_URL);
  console.log("MongoDB Connected");
} catch (err) {
  console.log(err);

}
}

connectDB();

app.use("/api", taskRoutes);




app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
