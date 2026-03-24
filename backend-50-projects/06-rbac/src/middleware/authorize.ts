import { Response, NextFunction } from "express";
import { AuthRequest, Permission, fail } from "../types";
import { roleHasPermission } from "../config/permissions";

/**
 * Authorization middleware factory.
 * Usage: authorize("article:editAny")
 *        authorize("article:create", "article:editOwn")  // requires ALL listed permissions
 *
 * Returns 401 if user is not authenticated (safety net).
 * Returns 403 if user's role lacks any of the required permissions.
 */
export function authorize(...requiredPermissions: Permission[]) {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json(fail("Authentication required."));
      return;
    }

    const { role } = req.user;

    const hasAll = requiredPermissions.every((perm) =>
      roleHasPermission(role, perm)
    );

    if (!hasAll) {
      res.status(403).json(
        fail(
          `Forbidden. Role '${role}' lacks required permission(s): ${requiredPermissions.join(", ")}`
        )
      );
      return;
    }

    next();
  };
}
