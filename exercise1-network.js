function network(phone) {
  if (phone.length !== 10 || phone.slice(0, 2) !== "07") {
 return "Invalid number";
   }
const prefix = phone.slice(0, 3);
if (prefix === "078" || prefix === "079") {
   return "MTN";
  } else if (prefix === "072" || prefix === "073") {
return "Airtel";
  } else {
 return "Invalid number";
 }
}
console.log(network("0788123456"));
console.log(network("0731234567"));
console.log(network("0751234567"));
console.log(network("078812345"));
