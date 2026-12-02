import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { EditorScreen } from "./EditorScreen";
import type { EditorHandlers } from "./EditorScreen";
import { useEditorAccess } from "./useEditorAccess";
import { useEditorProducts, useResolvedHomeText } from "../content/hooks";
import { useHomeText } from "../content/data";
import { seedStartingHomeText, seedStartingProducts } from "./seed";
import { upsertHomeText, deleteProduct } from "../content/mutations";
import { listOrderRequests } from "../content/orderApi";
import { useAuth } from "../../app/providers/AuthProvider";
import { blocksClient } from "../../lib/blocks/client";
import { useT } from "../../lib/i18n/LocalizationProvider";

export function EditorPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const access = useEditorAccess();
  const products = useEditorProducts();
  const homeTextQuery = useHomeText();
  const resolvedText = useResolvedHomeText();
  const { logout } = useAuth();
  const { t } = useT();
  const requestsQuery = useQuery({
    enabled: access.status === "editor",
    queryKey: ["content", "orderRequests"],
    queryFn: listOrderRequests
  });
  const queryClient = useQueryClient();
  const [notice, setNotice] = useState<string | undefined>();

  function refresh() {
    void queryClient.invalidateQueries({ queryKey: ["content"] });
  }

  const handlers: EditorHandlers = {
    onSaveHomeText: async (values) => {
      const existing = homeTextQuery.data?.itemId ? { itemId: homeTextQuery.data.itemId } : undefined;
      const result = await upsertHomeText(existing, values);
      if (result.ok) {
        refresh();
        setNotice(t("editor.saved"));
        onNavigate("/editor");
        return { ok: true };
      }
      return { ok: false, message: result.message };
    },
    onSeedProducts: async () => {
      const result = await seedStartingProducts(t);
      if (result.ok) {
        refresh();
        setNotice(t("editor.seedProductDone"));
      }
    },
    onSeedHomeText: async () => {
      const result = await seedStartingHomeText(t);
      if (result.ok) {
        refresh();
        setNotice(t("editor.seedHomeTextDone"));
      }
    },
    onInvite: async (email, firstName, lastName) => {
      try {
        await blocksClient.iam.users.create({
          email,
          firstName: firstName || undefined,
          lastName: lastName || undefined,
          roles: ["editor"]
        });
        return { ok: true };
      } catch (caught) {
        console.error(caught);
        return { ok: false, message: t("invite.failed") };
      }
    },
    onSignOut: async () => {
      await logout();
      onNavigate("/editor/sign-in");
    },
    onRemoveProduct: async (itemId) => {
      if (!window.confirm(t("form.deleteConfirm"))) return;
      const result = await deleteProduct(itemId);
      if (result.ok) {
        refresh();
        setNotice(t("editor.saved"));
      }
    }
  };

  if (access.status === "signed-out") {
    onNavigate("/editor/sign-in");
    return null;
  }

  const situation = access.status === "loading" || products.loading
    ? "loading"
    : access.status === "not-editor"
      ? "not-allowed"
      : products.error
        ? "error"
        : "normal";

  return (
    <EditorScreen
      situation={situation}
      products={products.items}
      currency={products.currency}
      homeText={resolvedText}
      requestCount={(requestsQuery.data ?? []).length}
      waitingCount={(requestsQuery.data ?? []).filter((row) => !row.replied).length}
      notice={notice}
      handlers={handlers}
      onNavigate={onNavigate}
    />
  );
}
