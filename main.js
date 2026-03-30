// 1. Ismni so'rash
let ism = prompt("Ismingizni kiriting:");

// 2. Element yaratish
let nameCard = document.createElement("div");
nameCard.textContent = ism;

// 3. CSS Stillari (Tashqi ko'rinish)
Object.assign(nameCard.style, {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "200px",
    width: "400px",
    fontSize: "40px",
    fontWeight: "bold",
    color: "white",
    backgroundColor: "#ff4757",
    borderRadius: "20px",
    boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
    cursor: "pointer",
    transition: "transform 0.3s, background-color 0.3s", // Animatsiya uchun
    margin: "100px auto",
    fontFamily: "Arial, sans-serif"
});

// 4. Qiziqarli funksiya: Bosganda rangni o'zgartirish
nameCard.addEventListener("click", () => {
    // Tasodifiy rang yaratish
    let randomColor = `hsl(${Math.random() * 360}, 70%, 50%)`;
    nameCard.style.backgroundColor = randomColor;
    
    // Kattalashish effekti
    nameCard.style.transform = "scale(1.1)";
    setTimeout(() => {
        nameCard.style.transform = "scale(1)";
    }, 200);
});

// 5. Sahifaga qo'shish
document.body.style.backgroundColor = "#f1f2f6";
document.body.appendChild(nameCard);