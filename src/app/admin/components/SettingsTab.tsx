"use client";

import { useState, useEffect } from "react";
import { GoldButton } from "@/components/ui";

export default function SettingsTab() {
  const [settings, setSettings] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    async function fetchSettings() {
      const res = await fetch("/api/cms/global");
      if (res.ok) {
        const data = await res.json();
        setSettings(data.settings);
      }
      setLoading(false);
    }
    fetchSettings();
  }, []);

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    await fetch("/api/cms/global", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    setSaving(false);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  if (loading) return <div>Loading settings...</div>;

  const inputCls = "mt-1 w-full rounded-sm border border-line bg-transparent px-4 py-2 text-ink focus:border-gold focus:outline-none";

  return (
    <div className="space-y-6 w-full">
      <h2 className="text-2xl font-serif text-ink">Global Settings</h2>
      <p className="text-sm text-ink/70">Update the contact information and social links that appear across the entire website.</p>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white p-6 rounded-md shadow-sm border border-line">
        
        {/* Left Column: Contact Details */}
        <div className="space-y-6">
          <h3 className="text-lg font-serif border-b border-line pb-2">Contact Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-ink/70">Email Address</label>
              <input type="email" name="email" defaultValue={settings.email || "hello@newangle.studio"} className={inputCls} />
              </div>
              <div>
              <label className="block text-sm font-medium text-ink/70">Phone Number</label>
              <input type="text" name="phone" defaultValue={settings.phone || "+91 98250 12345"} className={inputCls} />
              </div>
              <div>
              <label className="block text-sm font-medium text-ink/70">WhatsApp Number</label>
              <input type="text" name="whatsapp" defaultValue={settings.whatsapp || "+91 98250 12345"} className={inputCls} />
              </div>
              <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-ink/70">Studio Address</label>
              <textarea name="address" defaultValue={settings.address || "Kalavad Road, Rajkot, Gujarat 360005, India"} rows={3} className={inputCls} />
              </div>
          </div>
        </div>

        {/* Right Column: Social Media */}
        <div className="space-y-6">
          <h3 className="text-lg font-serif border-b border-line pb-2">Social Media Links</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
              <label className="block text-sm font-medium text-ink/70">Instagram URL</label>
              <input type="url" name="instagram" defaultValue={settings.instagram} className={inputCls} />
              </div>
              <div>
              <label className="block text-sm font-medium text-ink/70">Facebook URL</label>
              <input type="url" name="facebook" defaultValue={settings.facebook} className={inputCls} />
              </div>
              <div>
              <label className="block text-sm font-medium text-ink/70">YouTube URL</label>
              <input type="url" name="youtube" defaultValue={settings.youtube} className={inputCls} />
              </div>
              <div>
              <label className="block text-sm font-medium text-ink/70">LinkedIn URL</label>
              <input type="url" name="linkedin" defaultValue={settings.linkedin} className={inputCls} />
              </div>
              <div>
              <label className="block text-sm font-medium text-ink/70">Behance URL</label>
              <input type="url" name="behance" defaultValue={settings.behance} className={inputCls} />
              </div>
              <div>
              <label className="block text-sm font-medium text-ink/70">Pinterest URL</label>
              <input type="url" name="pinterest" defaultValue={settings.pinterest} className={inputCls} />
              </div>
          </div>
        </div>

        <div className="lg:col-span-2 pt-4 mt-2 flex items-center gap-4 border-t border-line">
            <GoldButton type="submit" disabled={saving}>
                {saving ? "Saving..." : "Save Settings"}
            </GoldButton>
            {success && <span className="text-sm text-green-600">Saved successfully!</span>}
        </div>
      </form>
    </div>
  );
}
