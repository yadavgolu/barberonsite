const app = require("./app");
const connectDB = require("./config/db");
require("dotenv").config({ quiet: true });

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
