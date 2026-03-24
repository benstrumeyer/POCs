import app from "./app";

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3010;

app.listen(PORT, () => {
  console.log(
    `Reservation service running on http://localhost:${PORT} [${process.env.NODE_ENV || "development"}]`
  );
  console.log(`  POST   /api/reservations`);
  console.log(`  GET    /api/reservations`);
  console.log(`  GET    /api/reservations/:id`);
  console.log(`  DELETE /api/reservations/:id`);
  console.log();
  console.log("Known users: user-1, user-2, user-3");
  console.log("Known slots: slot-1 (open), slot-2 (full), slot-3 (open)");
});
