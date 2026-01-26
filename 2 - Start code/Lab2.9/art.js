import figlet from "figlet";
figlet("Dyna", (err, data) => {
  if (err) {
    console.log("Something went wrong...");
    console.error(err);
    return;
  }
  console.log(data);
});