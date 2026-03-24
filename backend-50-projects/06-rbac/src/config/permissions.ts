import { Role, Permission } from "../types";

/**
 * Permission map: each role inherits all permissions of the roles below it,
 * plus its own additions.
 *
 * reader  -> base read + comment create
 * author  -> reader + article create/editOwn/deleteOwn
 * editor  -> author + article editAny/deleteAny/publishAny + comment deleteAny
 * admin   -> editor + user:manage (everything)
 */

const readerPerms: Permission[] = [
  "article:read",
  "comment:read",
  "comment:create",
];

const authorPerms: Permission[] = [
  ...readerPerms,
  "article:create",
  "article:editOwn",
  "article:deleteOwn",
  "comment:deleteOwn",
];

const editorPerms: Permission[] = [
  ...authorPerms,
  "article:editAny",
  "article:deleteAny",
  "article:publishAny",
  "comment:deleteAny",
];

const adminPerms: Permission[] = [
  ...editorPerms,
  "user:manage",
];

export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  reader: readerPerms,
  author: authorPerms,
  editor: editorPerms,
  admin: adminPerms,
};

/** Check whether a role has a specific permission. */
export function roleHasPermission(role: Role, permission: Permission): boolean {
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
}
