import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = 3000;

// Required for __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const users = [
    { email: "admin@gmail.com", password: "1234" }
];

// LOGIN
app.post("/login", (req, res) => {
    const { email, password } = req.body;

    const user = users.find(
        u => u.email === email && u.password === password
    );

    if (!user) {
        return res.status(401).json({ message: "Invalid email or password" });
    }

    res.json({ message: "Login successful" });
});

// GENERATE ITINERARY
app.post("/generate-itinerary", (req, res) => {
    const { destination, travelDate, days, budget, interests } = req.body;

    let itinerary = [];

    for (let i = 1; i <= days; i++) {
        itinerary.push({
            day: i,
            morning: `Visit famous landmarks in ${destination}`,
            afternoon: `Enjoy ${interests.join(", ")}`,
            evening: `Explore local food spots`,
            cost: Math.floor(budget / days)
        });
    }

    res.json({
        destination,
        travelDate,
        days,
        itinerary
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});