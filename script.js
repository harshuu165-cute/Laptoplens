function showLaptop(laptop){
let title=document.getElementById("title");
let details=document.getElementById("details");
let popup=document.getElementById("popup");
popup.style.display="block";
if(laptop=="asus"){
title.innerHTML="💻 ASUS Vivobook 15";
details.innerHTML=
"<b>Processor:</b> AMD Ryzen 5 7530U<br><br>"+
"<b>RAM:</b> 16GB DDR4<br><br>"+
"<b>Storage:</b> 512GB NVMe SSD<br><br>"+
"<b>Display:</b> 15.6'' Full HD IPS<br><br>"+
"<b>Graphics:</b> AMD Radeon Graphics<br><br>"+
"<b>Battery:</b> 50Wh<br><br>"+
"<b>Price:</b> ₹54,990<br><br>"+
"<b>Best For:</b> Programming, Students, Office Work";
}
else if(laptop=="lenovo"){
title.innerHTML="💻 Lenovo IdeaPad Slim 3";
details.innerHTML=
"<b>Processor:</b> Intel Core i5-13420H<br><br>"+
"<b>RAM:</b> 16GB DDR5<br><br>"+
"<b>Storage:</b> 512GB NVMe SSD<br><br>"+
"<b>Display:</b> 15.6'' Full HD IPS<br><br>"+
"<b>Graphics:</b> Intel UHD Graphics<br><br>"+
"<b>Battery:</b> 47Wh<br><br>"+
"<b>Price:</b> ₹56,490<br><br>"+
"<b>Best For:</b> Programming & Office Work";
}
else{
title.innerHTML="💻 Acer Aspire 5";
details.innerHTML=
"<b>Processor:</b> AMD Ryzen 7 7730U<br><br>"+
"<b>RAM:</b> 16GB DDR4<br><br>"+
"<b>Storage:</b> 512GB NVMe SSD<br><br>"+
"<b>Display:</b> 15.6'' Full HD IPS<br><br>"+
"<b>Graphics:</b> AMD Radeon Graphics<br><br>"+
"<b>Battery:</b> 50Wh<br><br>"+
"<b>Price:</b> ₹58,990<br><br>"+
"<b>Best For:</b> Programming, Editing & Light Gaming";
}
}
function featureDetails(type){
let title=document.getElementById("title");
let details=document.getElementById("details");
document.getElementById("popup").style.display="block";
if(type=="budget"){
title.innerHTML="💰 Budget Friendly";
details.innerHTML=
"✔ Choose a laptop according to your budget.<br><br>"+
"✔ Prefer SSD over HDD.<br><br>"+
"✔ Buy at least 16GB RAM.<br><br>"+
"✔ Latest processor is recommended.";
}
else if(type=="performance"){
title.innerHTML="⚡ High Performance";
details.innerHTML=
"✔ Ryzen 5 / Intel Core i5 or above.<br><br>"+
"✔ 16GB RAM.<br><br>"+
"✔ NVMe SSD.<br><br>"+
"✔ IPS Display for better viewing.";
}
else{
title.innerHTML="📘 Buying Guide";
details.innerHTML=
"✅ SSD is faster than HDD.<br><br>"+
"✅ Latest processor generation.<br><br>"+
"✅ IPS Display.<br><br>"+
"✅ Good Battery Backup.<br><br>"+
"❌ Avoid Intel Celeron.<br>"+
"❌ Avoid 4GB RAM.";
}
}
function closePopup(){
document.getElementById("popup").style.display="none";
}
window.onclick=function(event){
let popup=document.getElementById("popup");
if(event.target==popup){
popup.style.display="none";
}
}
function budgetInfo(budget){
if(budget=="20"){
showPopup(
"💰 Budget ₹20K - ₹30K",
"Recommended Laptops:<br><br>• ASUS Vivobook Go<br>• Lenovo V15<br>• Acer Aspire Lite<br><br>Best For: Students, Office Work"
);
}
else if(budget=="50"){
showPopup(
"💰 Budget ₹30K - ₹50K",
"Recommended Laptops:<br><br>• ASUS Vivobook 15<br>• Lenovo IdeaPad Slim 3<br>• HP 15s<br><br>Best For: Programming & College"
);
}
else{
showPopup(
"💰 Budget ₹50K - ₹70K",
"Recommended Laptops:<br><br>• Acer Aspire 5<br>• ASUS TUF Gaming<br>• Lenovo LOQ<br><br>Best For: Gaming & Editing"
);
}
}
function showPopup(titleText, detailsText){
document.getElementById("title").innerHTML = titleText;
document.getElementById("details").innerHTML = detailsText;
document.getElementById("popup").style.display = "block";
}
