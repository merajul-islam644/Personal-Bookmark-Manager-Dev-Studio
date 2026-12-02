import { blocksClient } from "../../lib/blocks/client";

type PresignResult = {
  uploadUrl?: string;
  fileId?: string;
  isSuccess?: boolean;
  errors?: Record<string, string>;
  requiredHeaders?: Record<string, string>;
};

// Upload a product photo to the project's Default (Azure) storage and return
// the file id to store on the product record. Files are Public so visitors can
// see the photo on the shop. The provider PUT sends no Blocks auth headers.
export async function uploadProductPhoto(file: File): Promise<string> {
  const presign = (await blocksClient.data.files.presignedUploadUrl({
    name: file.name,
    configurationName: "Default",
    accessModifier: "Public",
    contentType: file.type || "application/octet-stream",
    sizeInBytes: file.size
  })) as PresignResult;

  if (!presign || typeof presign !== "object" || presign.isSuccess === false) {
    throw new Error(presign?.errors ? JSON.stringify(presign.errors) : "The photo could not be uploaded.");
  }
  if (!presign.uploadUrl || !presign.fileId) {
    throw new Error("The photo could not be uploaded.");
  }

  await blocksClient.data.files.uploadToUrl({
    url: presign.uploadUrl,
    body: file,
    contentType: file.type || "application/octet-stream"
  });

  return presign.fileId;
}

// A stored photo is shown by its public download address. Build it from the
// file id through the SDK's file read, falling back to the id itself.
export async function photoUrl(fileId: string | undefined): Promise<string | undefined> {
  if (!fileId) return undefined;
  if (fileId.startsWith("http")) return fileId;
  try {
    const file = (await blocksClient.data.files.get(fileId, { configurationName: "Default" })) as {
      data?: { downloadUrl?: string; url?: string };
      downloadUrl?: string;
      url?: string;
    };
    return file?.data?.downloadUrl ?? file?.downloadUrl ?? (file?.data?.url ?? file?.url);
  } catch {
    return undefined;
  }
}
