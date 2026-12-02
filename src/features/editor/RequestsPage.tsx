import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { RequestsScreen } from "../requests/RequestsScreen";
import type { RequestRow } from "../requests/RequestsScreen";
import { useEditorAccess } from "./useEditorAccess";
import { listOrderRequests, setOrderReplied } from "../content/orderApi";
import { useT } from "../../lib/i18n/LocalizationProvider";

export function RequestsPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const access = useEditorAccess();
  const { t } = useT();
  const queryClient = useQueryClient();
  const [notice, setNotice] = useState<string | undefined>();

  const query = useQuery({
    enabled: access.status === "editor",
    queryKey: ["content", "orderRequests"],
    queryFn: listOrderRequests
  });

  const markMutation = useMutation({
    mutationFn: ({ itemId, replied }: { itemId: string; replied: boolean }) => setOrderReplied(itemId, replied),
    onSuccess: (result) => {
      if (result.ok) {
        setNotice(t("requests.repliedToast"));
        void queryClient.invalidateQueries({ queryKey: ["content", "orderRequests"] });
      } else {
        setNotice(t("requests.updateFailed"));
      }
    }
  });

  if (access.status === "signed-out") {
    onNavigate("/editor/sign-in");
    return null;
  }

  const rows: RequestRow[] = (query.data ?? []).map((record) => ({
    itemId: record.itemId,
    product: record.product ?? "",
    productId: record.productId,
    name: record.name ?? "",
    email: record.email ?? "",
    phone: record.phone ?? "",
    quantity: typeof record.quantity === "number" ? record.quantity : 0,
    sentAt: record.sentAt ?? "",
    replied: Boolean(record.replied)
  }));

  const situation = access.status !== "editor"
    ? "not-allowed"
    : query.isLoading
      ? "normal"
      : rows.length === 0
        ? "empty"
        : "normal";

  async function mark(itemId: string, replied: boolean) {
    await markMutation.mutateAsync({ itemId, replied });
  }

  return (
    <RequestsScreen
      situation={situation}
      requests={rows}
      notice={notice}
      onMarkReplied={(itemId) => mark(itemId, true)}
      onMarkNotReplied={(itemId) => mark(itemId, false)}
      onNavigate={onNavigate}
    />
  );
}
