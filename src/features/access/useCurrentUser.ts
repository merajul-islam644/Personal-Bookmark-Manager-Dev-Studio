import { useQuery } from "@tanstack/react-query";
import type { BlocksUser } from "@seliseblocks/client";
import { useAuth } from "../../app/providers/AuthProvider";
import { blocksClient } from "../../lib/blocks/client";

export function useCurrentUser() {
  const { status } = useAuth();
  return useQuery({
    enabled: status === "authenticated",
    queryFn: () => blocksClient.iam.me(),
    queryKey: ["iam", "me"]
  });
}

// Roles come back as a plain list in a single-company project, and grouped by
// company id in a multi-company project. Accept both rather than treating a
// non-list as "no roles", which would hide the whole editors' area.
export function readRoleSlugs(roles: unknown): string[] {
  if (Array.isArray(roles)) return roles.map(String);
  if (roles && typeof roles === "object") {
    const merged: string[] = [];
    for (const value of Object.values(roles)) {
      if (Array.isArray(value)) merged.push(...value.map(String));
    }
    return merged;
  }
  return [];
}

export function userDisplayName(profile?: BlocksUser): string {
  if (!profile) return "";
  const name = [profile.firstName, profile.lastName].filter(Boolean).join(" ").trim();
  return name || profile.email || "";
}
