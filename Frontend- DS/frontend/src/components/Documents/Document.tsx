import { useEffect, useState } from "react";

import { api, type DocumentItem } from "../../services/api";

export default function Document() {
  const [documents, setDocuments] = useState<DocumentItem[]>([]);

  const [loading, setLoading] = useState(true);

  const [uploadLoading, setUploadLoading] = useState(false);

  const [uploadMessage, setUploadMessage] = useState("");

  useEffect(() => {
    async function loadDocuments() {
      try {
        const response = await api.documents();

        setDocuments(response.data);
      } catch (error) {
        console.error("Documents loading error:", error);
      } finally {
        setLoading(false);
      }
    }

    loadDocuments();
  }, []);

  async function handleUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setUploadMessage("PDF, JPG, PNG ya WEBP upload karo.");

      event.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setUploadMessage("Maximum file size 10 MB hai.");

      event.target.value = "";
      return;
    }

    try {
      setUploadLoading(true);
      setUploadMessage("");

      const response = await api.uploadDocument(file);

      setUploadMessage(response.message || "Document uploaded successfully.");
    } catch (error) {
      console.error("Upload error:", error);

      setUploadMessage(
        error instanceof Error ? error.message : "Document upload failed.",
      );
    } finally {
      setUploadLoading(false);
      event.target.value = "";
    }
  }

  return (
    <section id="documents" className="ds-section relative">
      <div className="ds-container">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="ds-eyebrow">✦ Document Assistance</span>

            <h2 className="ds-title">
              Documents shouldn't
              <span className="block text-cyan-300">feel complicated.</span>
            </h2>

            <p className="ds-description mx-0">
              Upload a supported document and Digital Saathi can securely
              receive it for processing.
            </p>

            <div className="mt-8 space-y-4">
              {loading ? (
                <p className="text-sm text-white/40">
                  Loading document information...
                </p>
              ) : (
                documents.map((item) => (
                  <div key={item.slug} className="ds-card p-5">
                    <div className="flex items-center gap-4">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-300/10">
                        📄
                      </span>

                      <div>
                        <h3 className="font-bold text-white">{item.name}</h3>

                        <p className="text-xs text-cyan-200/60">
                          {item.category}
                        </p>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-6 text-white/45">
                      {item.description}
                    </p>

                    <p className="mt-3 text-xs text-white/30">
                      {item.validityNote}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="ds-card p-6 md:p-8">
            <div className="rounded-2xl border border-dashed border-cyan-300/20 bg-cyan-300/[0.03] p-10 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/[0.06] text-3xl">
                📄
              </div>

              <h3 className="mt-5 text-xl font-bold text-white">
                Document Assistant
              </h3>

              <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-white/40">
                Upload PDF, JPG, PNG or WEBP and send it to the secure document
                endpoint.
              </p>

              <input
                id="document-upload"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,.webp"
                className="hidden"
                onChange={handleUpload}
              />

              <label
                htmlFor="document-upload"
                className="mt-7 inline-flex cursor-pointer rounded-xl bg-cyan-300 px-6 py-3 text-sm font-bold text-black transition hover:bg-cyan-200"
              >
                {uploadLoading ? "Uploading..." : "Upload Document"}
              </label>

              {uploadMessage && (
                <p className="mt-4 text-sm text-cyan-200">{uploadMessage}</p>
              )}

              <p className="mt-4 text-xs text-white/25">
                Never upload OTPs, passwords, PINs or unnecessary sensitive
                information.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
