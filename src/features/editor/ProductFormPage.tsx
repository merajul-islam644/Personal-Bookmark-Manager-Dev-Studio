import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { ProductFormScreen } from "../product-form/ProductFormScreen";
import type { ProductFormValues } from "../product-form/ProductFormScreen";
import { useEditorAccess } from "./useEditorAccess";
import { useEditorProducts } from "../content/hooks";
import { createProduct, updateProduct, deleteProduct } from "../content/mutations";
import { uploadProductPhoto } from "../content/upload";
import { useT } from "../../lib/i18n/LocalizationProvider";

const emptyValues: ProductFormValues = { name: "", description: "", price: "", position: "1" };

export function ProductFormPage({ itemId, onNavigate }: { itemId?: string; onNavigate: (path: string) => void }) {
  const access = useEditorAccess();
  const products = useEditorProducts();
  const { t } = useT();
  const queryClient = useQueryClient();
  const [values, setValues] = useState<ProductFormValues>(emptyValues);
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | undefined>();
  const [saved, setSaved] = useState(false);
  const isNew = !itemId || itemId === "new";

  const record = isNew ? undefined : products.items.find((item) => item.itemId === itemId);

  useEffect(() => {
    if (record) {
      setValues({
        name: record.name,
        description: record.description,
        price: String(record.price),
        position: record.position ? String(record.position) : "1",
        photo: record.photo
      });
    }
  }, [record?.itemId, record?.name, record?.description, record?.price, record?.position, record?.photo]);

  function refresh() {
    void queryClient.invalidateQueries({ queryKey: ["content"] });
  }

  async function save(next: ProductFormValues) {
    setErrorMessage(undefined);
    if (!next.name.trim() || !next.description.trim() || !next.price.trim()) {
      setErrorMessage(t("form.errorRequired"));
      return;
    }
    const price = Number(next.price);
    if (!(price > 0)) {
      setErrorMessage(t("form.errorPrice"));
      return;
    }
    setSaving(true);
    const input = {
      name: next.name.trim(),
      description: next.description.trim(),
      price,
      position: Number(next.position) || 1,
      photo: next.photo
    };
    const result = isNew
      ? await createProduct(input)
      : await updateProduct(itemId as string, input);
    setSaving(false);
    if (!result.ok) {
      setErrorMessage(result.message || t("form.saveFailed"));
      return;
    }
    setSaved(true);
    refresh();
  }

  async function remove() {
    if (isNew) return;
    if (!window.confirm(t("form.deleteConfirm"))) return;
    setSaving(true);
    const result = await deleteProduct(itemId as string);
    setSaving(false);
    if (!result.ok) {
      setErrorMessage(result.message || t("form.deleteFailed"));
      return;
    }
    refresh();
    onNavigate("/editor");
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
    <ProductFormScreen
      situation={saved ? "done" : "normal"}
      initial={values}
      isNew={isNew}
      viewItemId={isNew ? undefined : itemId}
      currency={products.currency}
      saving={saving}
      errorMessage={errorMessage}
      onUploadPhoto={uploadProductPhoto}
      onSave={save}
      onDelete={remove}
      onNavigate={onNavigate}
    />
  );
}
