function toggleMenu(){
  document.getElementById("navLinks").classList.toggle("open");
}

document.querySelectorAll(".nav-links a").forEach(link=>{
  link.addEventListener("click",()=>document.getElementById("navLinks").classList.remove("open"));
});

function orderItem(item, price){
  const phone = "91XXXXXXXXXX";
  const message = `Hello MDS Kitchen! I want to order ${item} for ₹${price}. Please confirm availability.`;
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, "_blank");
}

function sendMessage(event){
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const businessPhone = "91XXXXXXXXXX";
  const text = `Hello MDS Kitchen!%0A%0AName: ${name}%0APhone: ${phone}%0AEmail: ${email}%0AMessage: ${message}`;
  window.open(`https://wa.me/${businessPhone}?text=${text}`, "_blank");

  const toast = document.getElementById("toast");
  toast.textContent = "Opening WhatsApp...";
  toast.classList.add("show");
  setTimeout(()=>toast.classList.remove("show"),2500);
}
