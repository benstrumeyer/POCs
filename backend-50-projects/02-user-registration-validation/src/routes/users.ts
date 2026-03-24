import { Router } from "express";
import { validate } from "../middleware/validate";
import {
  registrationSchema,
  updateProfileSchema,
  idParamSchema,
  listUsersQuerySchema,
} from "../schemas/user";
import {
  registerUser,
  getUserById,
  updateUser,
  listUsers,
} from "../controllers/users";

const router = Router();

// POST /api/users/register
router.post(
  "/register",
  validate({ body: registrationSchema }),
  registerUser,
);

// GET /api/users  (list with query validation)
router.get(
  "/",
  validate({ query: listUsersQuerySchema }),
  listUsers,
);

// GET /api/users/:id
router.get(
  "/:id",
  validate({ params: idParamSchema }),
  getUserById,
);

// PUT /api/users/:id
router.put(
  "/:id",
  validate({ params: idParamSchema, body: updateProfileSchema }),
  updateUser,
);

export default router;
