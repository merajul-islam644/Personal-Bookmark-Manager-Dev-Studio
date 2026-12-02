import { useAuth } from "../../app/providers/AuthProvider";
import { useCurrentUser, readRoleSlugs } from "../access/useCurrentUser";

export type EditorAccess = {
  status: "loading" | "signed-out" | "not-editor" | "editor";
  email?: string;
};

// Editors are people whose IAM account holds the editor role. The account can
// also carry the platform's base role, so look for the editor slug among all of
// the person's roles (a plain list, or grouped by company).
export function useEditorAccess(): EditorAccess {
  const { status } = useAuth();
  const me = useCurrentUser();

  if (status === "loading") return { status: "loading" };
  if (status === "unauthenticated") return { status: "signed-out" };
  if (me.isLoading) return { status: "loading" };
  if (me.isError) return { status: "not-editor" };

  const profile = me.data?.data as { roles?: unknown; email?: string } | undefined;
  const roles = readRoleSlugs(profile?.roles);
  const isEditor = roles.map((role) => role.toLowerCase()).includes("editor");
  return { status: isEditor ? "editor" : "not-editor", email: profile?.email };
}
