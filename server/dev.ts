import "dotenv/config";
import app from "../api/index";

const PORT = Number(process.env.PORT) || 5000;

const missing = ["EMAIL_USER", "EMAIL_PASS"].filter((key) => !process.env[key]);
if (missing.length) {
  console.warn(`Missing ${missing.join(", ")} in .env. Copy .env.example to .env and add your Gmail App Password.`);
}

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
