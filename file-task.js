const fs = require("fs");

// 1. Create welcome.txt
fs.writeFileSync("welcome.txt", "Hello Node");

// 2. Read hello.txt
fs.readFile("welcome.txt", "utf8", (err, data) => {

  if (err) {
    console.log("Error reading file:", err);
    return;
  }
  console.log("hello.txt content:");
  console.log(data);
});
