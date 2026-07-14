export const WEB3FORMS_URL = "https://api.web3forms.com/submit";

export function getWeb3FormsAccessKey(): string {
  return process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ?? "";
}

export async function submitWeb3Form(
  fields: Record<string, string>,
): Promise<{ success: boolean; message?: string }> {
  const accessKey = getWeb3FormsAccessKey();
  if (!accessKey) {
    throw new Error("Web3Forms access key is not configured. Add NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY to .env.local");
  }

  const response = await fetch(WEB3FORMS_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: accessKey,
      ...fields,
    }),
  });

  const result = (await response.json()) as { success?: boolean; message?: string };

  if (!response.ok || !result.success) {
    throw new Error(result.message ?? "Form submission failed. Please try again.");
  }

  return { success: true, message: result.message };
}
