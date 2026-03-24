import app from "./app";

const PORT = process.env.PORT || 3009;

app.listen(PORT, () => {
  console.log(`Task API running on http://localhost:${PORT}`);
});
