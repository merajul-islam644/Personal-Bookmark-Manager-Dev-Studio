import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { HomeTextScreen } from "../home-text/HomeTextScreen";
import type { HomeTextValues } from "../home-text/HomeTextScreen";
import { useEditorAccess } from "./useEditorAccess";
import { useHomeText } from "../content/data";
import { useResolvedHomeText } from "../content/hooks";
import { upsertHomeText } from "../content/mutations";
import { useT } from "../../lib/i18n/LocalizationProvider";

export function HomeTextPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  const access = useEditorAccess();
  const homeTextQuery = useHomeText();
  const resolved = useResolvedHomeText();
  const { t } = useT();
  const queryClient = useQueryClient();
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | undefined>();
  const [saved, setSaved] = useState(false);

  async function save(values: HomeTextValues) {
    setErrorMessage(undefined);
    if (!values.headline.trim()) {
      setErrorMessage(t("homeText.errorHeadline"));
      return;
    }
    if (!values.intro.trim()) {
      setErrorMessage(t("homeText.errorIntro"));
      return;
    }
    setSaving(true);
    const existing = homeTextQuery.data?.itemId ? { itemId: homeTextQuery.data.itemId } : undefined;
    const result = await upsertHomeText(existing, {
      headline: values.headline.trim(),
      intro: values.intro.trim(),
      buttonLabel: values.buttonLabel.trim()
    });
    setSaving(false);
    if (!result.ok) {
      setErrorMessage(result.message || t("homeText.saveFailed"));
      return;
    }
    setSaved(true);
    void queryClient.invalidateQueries({ queryKey: ["content"] });
  }

  if (access.status === "signed-out") {
    onNavigate("/editor/sign-in");
    return null;
  }
  if (access.status !== "editor") {
    onNavigate("/editor");
    return null;
  }

  return (
    <HomeTextScreen
      situation={saved ? "done" : "normal"}
      initial={resolved}
      saving={saving}
      errorMessage={errorMessage}
      onSave={save}
      onNavigate={onNavigate}
    />
  );
}
