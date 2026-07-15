"use client";

import { useState, useEffect } from "react";
import { GoldButton } from "@/components/ui";

const PAGES = ["home", "about", "contact"];

export default function PagesTab() {
  const [selectedPage, setSelectedPage] = useState("home");
  const [content, setContent] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");

  useEffect(() => {
    async function fetchContent() {
      setLoading(true);
      const res = await fetch(`/api/cms?page=${selectedPage}`);
      if (res.ok) {
        const data = await res.json();
        setContent(data.content || {});
      }
      setLoading(false);
    }
    fetchContent();
  }, [selectedPage]);

    const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSaving(true);
        setSuccess(false);

        const form = e.currentTarget;
        const formData = new FormData(form);
        const data: any = {};
        
        // Handle file uploads first
        const fileInputs = form.querySelectorAll<HTMLInputElement>('input[type="file"]');
        for (const input of Array.from(fileInputs)) {
            const file = input.files?.[0];
            if (file && file.size > 0) {
                const uploadData = new FormData();
                uploadData.append("file", file);
                try {
                    const uploadRes = await fetch("/api/upload", { method: "POST", body: uploadData });
                    if (uploadRes.ok) {
                        const { imageId } = await uploadRes.json();
                        data[input.name] = imageId;
                    }
                } catch (e) {
                    console.error("Upload failed", e);
                }
            } else {
                if (input.name.startsWith("matImage_")) {
                    const idx = parseInt(input.name.split("_")[1]);
                    data[input.name] = content.materials?.[idx]?.imageId || "";
                } else if (input.name.startsWith("igImage_")) {
                    const idx = parseInt(input.name.split("_")[1]);
                    data[input.name] = content.instagram?.[idx]?.imageId || "";
                } else if (content[input.name]) {
                    data[input.name] = content[input.name];
                }
            }
        }

        // Add regular form fields
        for (const [key, value] of Array.from(formData.entries())) {
            if (!(value instanceof File)) {
                data[key] = value;
            }
        }

        // Reconstruct arrays
        data.materials = [];
        for (let i = 0; i < 8; i++) {
            if (data[`matName_${i}`] || data[`matImage_${i}`] || content.materials?.[i]) {
                data.materials.push({
                    name: data[`matName_${i}`] || "",
                    spec: data[`matSpec_${i}`] || "",
                    tone: data[`matTone_${i}`] || "",
                    imageId: data[`matImage_${i}`] || "",
                });
            }
            delete data[`matName_${i}`];
            delete data[`matSpec_${i}`];
            delete data[`matTone_${i}`];
            delete data[`matImage_${i}`];
        }

        data.instagram = [];
        for (let i = 0; i < 8; i++) {
            if (data[`igCaption_${i}`] || data[`igImage_${i}`] || content.instagram?.[i]) {
                data.instagram.push({
                    caption: data[`igCaption_${i}`] || "",
                    imageId: data[`igImage_${i}`] || "",
                });
            }
            delete data[`igCaption_${i}`];
            delete data[`igImage_${i}`];
        }

        await fetch(`/api/cms?page=${selectedPage}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ content: data }),
        });

        setContent(data);
    setSaving(false);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
    
    // Refresh the iframe preview
    const iframe = document.getElementById("preview-iframe") as HTMLIFrameElement;
    if (iframe) {
        iframe.src = iframe.src;
    }
  };

  const getPreviewUrl = () => {
    if (selectedPage === "home") return "/";
    return `/${selectedPage}`;
  };

  const inputCls = "mt-1 w-full rounded-sm border border-line bg-transparent px-4 py-2 text-ink focus:border-gold focus:outline-none";

  return (
    <div className="flex flex-col h-full min-h-0 space-y-4">
      <div className="flex items-center justify-between shrink-0">
        <h2 className="text-2xl font-serif text-ink">Page Editor</h2>
        <div className="flex gap-2">
            {PAGES.map(p => (
                <button
                    key={p}
                    onClick={() => setSelectedPage(p)}
                    className={`px-4 py-1.5 text-xs font-medium uppercase tracking-widest rounded-sm transition-colors ${selectedPage === p ? 'bg-ink text-cream' : 'bg-ink/5 text-ink/70 hover:bg-ink/10'}`}
                >
                    {p}
                </button>
            ))}
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-0">
        {/* Editor Pane */}
        <div className="bg-white rounded-md shadow-sm border border-line flex flex-col h-full overflow-hidden">
            {loading ? (
                <div className="p-6">Loading content...</div>
            ) : (
                <form onSubmit={handleSave} className="flex flex-col h-full">
                    <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {selectedPage === "home" && (
                        <>
                            <h3 className="font-serif text-lg text-ink bg-ink/5 p-2 rounded-sm mt-4">1. Hero Section</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-ink/70">Hero Headline (Word 1)</label>
                                    <input type="text" name="heroWord1" defaultValue={content.heroWord1 || "NEWANGLE"} className={inputCls} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-ink/70">Hero Headline (Word 2)</label>
                                    <input type="text" name="heroWord2" defaultValue={content.heroWord2 || "Design Studio"} className={inputCls} />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-ink/70">Hero Subtext</label>
                                    <textarea name="heroSubtext" defaultValue={content.heroSubtext || "Crafting timeless interior & architectural experiences — where light, material and proportion become emotion."} rows={3} className={inputCls} />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-ink/70">Background Image (Landscape 16:9, ~1920x1080)</label>
                                    <input type="file" accept="image/*" name="heroBgImage" className={inputCls} />
                                    {content.heroBgImage && <p className="text-xs text-ink/50 mt-1">✓ Custom image uploaded.</p>}
                                </div>
                            </div>

                            <h3 className="font-serif text-lg text-ink bg-ink/5 p-2 rounded-sm mt-8">2. About Section</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-ink/70">Eyebrow (Small Top Text)</label>
                                    <input type="text" name="aboutEyebrow" defaultValue={content.aboutEyebrow || "The Studio"} className={inputCls} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-ink/70">Main Headline (Line 1)</label>
                                    <input type="text" name="aboutHeadline1" defaultValue={content.aboutHeadline1 || "Design isn't decoration."} className={inputCls} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-ink/70">Main Headline (Line 2)</label>
                                    <input type="text" name="aboutHeadline2" defaultValue={content.aboutHeadline2 || "It's how a space"} className={inputCls} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-ink/70">Main Headline (Line 3)</label>
                                    <input type="text" name="aboutHeadline3" defaultValue={content.aboutHeadline3 || "makes people feel."} className={inputCls} />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-ink/70">Paragraph 1</label>
                                    <textarea name="aboutPara1" defaultValue={content.aboutPara1 || "Newangle was founded on a simple belief — that great design is invisible. Founded in Rajkot in 2013 by a small team of architects and interior designers, we have spent over a decade shaping homes, villas and spaces that feel quietly inevitable."} rows={3} className={inputCls} />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-ink/70">Paragraph 2</label>
                                    <textarea name="aboutPara2" defaultValue={content.aboutPara2 || "We are obsessed with proportion, light and the way a room is entered. Our work strips away the unnecessary to reveal spaces that are calm, generous and deeply human."} rows={3} className={inputCls} />
                                </div>
                            </div>

                            <h3 className="font-serif text-lg text-ink bg-ink/5 p-2 rounded-sm mt-8">3. Services Section</h3>
                            <div className="grid grid-cols-1 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-ink/70">Eyebrow</label>
                                    <input type="text" name="servicesEyebrow" defaultValue={content.servicesEyebrow || "Capabilities"} className={inputCls} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-ink/70">Headline</label>
                                    <input type="text" name="servicesHeadline" defaultValue={content.servicesHeadline || "What we"} className={inputCls} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-ink/70">Headline (Gold)</label>
                                    <input type="text" name="servicesHeadlineGold" defaultValue={content.servicesHeadlineGold || "do"} className={inputCls} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-ink/70">Description</label>
                                    <textarea name="servicesDesc" defaultValue={content.servicesDesc || "Nine disciplines, one seamless practice — from first sketch to the final styled detail."} rows={2} className={inputCls} />
                                </div>
                            </div>
                        </>
                    )}

                    {selectedPage === "contact" && (
                        <>
                            <h3 className="font-serif text-lg">Contact Hero</h3>
                            <div>
                                <label className="block text-sm font-medium text-ink/70">Headline Line 1</label>
                                <input type="text" name="contactLine1" defaultValue={content.contactLine1 || "Let's create"} className={inputCls} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-ink/70">Headline Line 2 (Gold)</label>
                                <input type="text" name="contactLine2" defaultValue={content.contactLine2 || "something extraordinary"} className={inputCls} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-ink/70">Subtext</label>
                                <textarea name="contactSubtext" defaultValue={content.contactSubtext || "Tell us about your space, your life and the feeling you want it to hold. We reply to every enquiry within two working days."} rows={3} className={inputCls} />
                            </div>
                        </>
                    )}

                    {selectedPage === "about" && (
                        <>
                            <h3 className="font-serif text-lg text-ink bg-ink/5 p-2 rounded-sm mt-4">1. About Intro</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-ink/70">Eyebrow (Small Top Text)</label>
                                    <input type="text" name="aboutEyebrow" defaultValue={content.aboutEyebrow || "The Studio"} className={inputCls} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-ink/70">Main Headline (Line 1)</label>
                                    <input type="text" name="aboutHeadline1" defaultValue={content.aboutHeadline1 || "Design isn't decoration."} className={inputCls} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-ink/70">Main Headline (Line 2)</label>
                                    <input type="text" name="aboutHeadline2" defaultValue={content.aboutHeadline2 || "It's how a space"} className={inputCls} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-ink/70">Main Headline (Line 3)</label>
                                    <input type="text" name="aboutHeadline3" defaultValue={content.aboutHeadline3 || "makes people feel."} className={inputCls} />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-ink/70">Paragraph 1</label>
                                    <textarea name="aboutPara1" defaultValue={content.aboutPara1 || "Newangle was founded on a simple belief — that great design is invisible."} rows={3} className={inputCls} />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-ink/70">Paragraph 2</label>
                                    <textarea name="aboutPara2" defaultValue={content.aboutPara2 || "We are obsessed with proportion, light and the way a room is entered."} rows={3} className={inputCls} />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-ink/70">Portrait Image (Portrait 4:5, ~800x1000)</label>
                                    <input type="file" accept="image/*" name="aboutPortraitImage" className={inputCls} />
                                    {content.aboutPortraitImage && <p className="text-xs text-ink/50 mt-1">✓ Custom portrait uploaded.</p>}
                                </div>
                            </div>

                            <h3 className="font-serif text-lg text-ink bg-ink/5 p-2 rounded-sm mt-8">2. Stats Section</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-ink/70">Eyebrow</label>
                                    <input type="text" name="statsEyebrow" defaultValue={content.statsEyebrow || "By the numbers"} className={inputCls} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-ink/70">Sub-text</label>
                                    <input type="text" name="statsSub" defaultValue={content.statsSub || "A decade of craft"} className={inputCls} />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-ink/70">Background Image (Landscape 16:9, ~1920x1080)</label>
                                    <input type="file" accept="image/*" name="statsBgImage" className={inputCls} />
                                    {content.statsBgImage && <p className="text-xs text-ink/50 mt-1">✓ Custom image uploaded.</p>}
                                </div>
                            </div>

                            <h3 className="font-serif text-lg text-ink bg-ink/5 p-2 rounded-sm mt-8">3. Material Library</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-ink/70">Eyebrow</label>
                                    <input type="text" name="matEyebrow" defaultValue={content.matEyebrow || "The Library"} className={inputCls} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-ink/70">Headline</label>
                                    <input type="text" name="matHeadline" defaultValue={content.matHeadline || "Material"} className={inputCls} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-ink/70">Headline (Gold)</label>
                                    <input type="text" name="matHeadlineGold" defaultValue={content.matHeadlineGold || "palette"} className={inputCls} />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-ink/70">Description</label>
                                    <textarea name="matDesc" defaultValue={content.matDesc || "A curated library of stone, wood, metal and fabric..."} rows={2} className={inputCls} />
                                </div>
                            </div>
                            
                            <h4 className="font-serif text-md mt-6 mb-2">Material Items (8 slots)</h4>
                            <div className="space-y-4">
                                {[...Array(8)].map((_, i) => (
                                    <div key={`mat_${i}`} className="p-4 border border-line rounded-sm bg-ink/5 grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <p className="md:col-span-2 text-xs font-medium text-ink/50 uppercase tracking-widest border-b border-line pb-2">Slot {i + 1}</p>
                                        <div>
                                            <label className="block text-sm font-medium text-ink/70">Name</label>
                                            <input type="text" name={`matName_${i}`} defaultValue={content.materials?.[i]?.name || ""} className={inputCls} />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-ink/70">Specification</label>
                                            <input type="text" name={`matSpec_${i}`} defaultValue={content.materials?.[i]?.spec || ""} className={inputCls} />
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-ink/70">Tone</label>
                                            <input type="text" name={`matTone_${i}`} defaultValue={content.materials?.[i]?.tone || ""} className={inputCls} />
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-ink/70">Image (Portrait 4:5)</label>
                                            <input type="file" accept="image/*" name={`matImage_${i}`} className={inputCls} />
                                            {content.materials?.[i]?.imageId && <p className="text-xs text-ink/50 mt-1">✓ Custom image uploaded.</p>}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <h3 className="font-serif text-lg text-ink bg-ink/5 p-2 rounded-sm mt-8">4. Instagram Gallery</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-ink/70">Eyebrow</label>
                                    <input type="text" name="igEyebrow" defaultValue={content.igEyebrow || "The Journal"} className={inputCls} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-ink/70">Headline</label>
                                    <input type="text" name="igHeadline" defaultValue={content.igHeadline || "On"} className={inputCls} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-ink/70">Headline (Gold)</label>
                                    <input type="text" name="igHeadlineGold" defaultValue={content.igHeadlineGold || "Instagram"} className={inputCls} />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-ink/70">Instagram Handle</label>
                                    <input type="text" name="igHandle" defaultValue={content.igHandle || "@newangle.studio"} className={inputCls} />
                                </div>
                            </div>

                            <h4 className="font-serif text-md mt-6 mb-2">Instagram Posts (8 slots)</h4>
                            <div className="space-y-4">
                                {[...Array(8)].map((_, i) => (
                                    <div key={`ig_${i}`} className="p-4 border border-line rounded-sm bg-ink/5 grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <p className="md:col-span-2 text-xs font-medium text-ink/50 uppercase tracking-widest border-b border-line pb-2">Post {i + 1}</p>
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-ink/70">Caption</label>
                                            <input type="text" name={`igCaption_${i}`} defaultValue={content.instagram?.[i]?.caption || ""} className={inputCls} />
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-ink/70">Image (Varying aspect ratios)</label>
                                            <input type="file" accept="image/*" name={`igImage_${i}`} className={inputCls} />
                                            {content.instagram?.[i]?.imageId && <p className="text-xs text-ink/50 mt-1">✓ Custom image uploaded.</p>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}

                    </div>

                    <div className="p-4 flex items-center gap-4 bg-ink/5 border-t border-line mt-auto shrink-0">
                        <GoldButton type="submit" disabled={saving}>
                            {saving ? "Saving..." : "Save Page Content"}
                        </GoldButton>
                        {success && <span className="text-sm text-green-600 font-medium">Saved successfully!</span>}
                    </div>
                </form>
            )}
        </div>

        {/* Live Preview Pane */}
        <div className="bg-ink/5 rounded-md border border-line flex flex-col overflow-hidden h-full">
            <div className="bg-ink text-cream/70 text-xs py-2 px-4 flex justify-between items-center z-10">
                <span>Live Preview: {getPreviewUrl()}</span>
                <div className="flex gap-4 items-center">
                    <div className="flex gap-2">
                        <button onClick={() => setDevice("desktop")} className={`px-2 py-0.5 rounded-sm transition-colors ${device === "desktop" ? "bg-cream/20 text-cream" : "hover:text-cream"}`}>Desktop</button>
                        <button onClick={() => setDevice("mobile")} className={`px-2 py-0.5 rounded-sm transition-colors ${device === "mobile" ? "bg-cream/20 text-cream" : "hover:text-cream"}`}>Mobile</button>
                    </div>
                    <button onClick={() => {
                        const iframe = document.getElementById("preview-iframe") as HTMLIFrameElement;
                        if (iframe) iframe.src = iframe.src;
                    }} className="hover:text-cream ml-2 border-l border-cream/20 pl-4">Refresh ↻</button>
                </div>
            </div>
            
            <div className="relative w-full flex-1 bg-ink/10 overflow-hidden">
                <div 
                    className="absolute left-1/2 top-4 origin-top transition-all duration-300 shadow-2xl rounded-sm overflow-hidden"
                    style={{
                        width: device === 'desktop' ? '1280px' : '375px',
                        height: device === 'desktop' ? '800px' : '812px',
                        transform: `translateX(-50%) scale(${device === 'desktop' ? 0.45 : 0.8})`,
                    }}
                >
                    <iframe 
                        id="preview-iframe"
                        src={getPreviewUrl()} 
                        className="w-full h-full bg-white"
                        title="Live Preview"
                    />
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
