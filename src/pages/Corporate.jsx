import { useRef, useState } from "react"
import { studio } from "../data/site"
import usePageTitle from "../hooks/usePageTitle"

const CATEGORIES = ["All", "T-Shirts", "Coffee Mugs", "Bottles", "Diaries", "Bags & Kits"]

const SWATCHES = {
  black: { name: "Jet Black", hex: "#141418" },
  navy: { name: "Navy Blue", hex: "#17172d" },
  white: { name: "Crisp White", hex: "#ffffff" },
  grey: { name: "Heather Grey", hex: "#9ca3af" },
  coral: { name: "Studio Coral", hex: "#ff805f" },
  forest: { name: "Forest Green", hex: "#1c3830" },
  cream: { name: "Warm Cream", hex: "#f3efe4" },
  copper: { name: "Copper", hex: "#9a5b3c" },
}

const CATALOG = [
  {
    id: "custom-apparel-pack",
    name: "Custom T-Shirts, Hoodies & Polos",
    category: "T-Shirts",
    moq: "25 pcs",
    fabric: "100% Bio-Wash Cotton · Screen / DTF / Embroidery",
    colors: ["navy", "white", "black", "grey"],
    image: "/corporate/corp-tshirts.jpg",
  },
  {
    id: "round-neck-cotton",
    name: "Bio-Wash Cotton Round Neck T-Shirt",
    category: "T-Shirts",
    moq: "25 pcs",
    fabric: "100% Premium Cotton · 180–220 GSM · 10+ Wash Print",
    colors: ["black", "navy", "white", "coral", "forest"],
    image: "/corporate/round-neck-colors.jpg",
  },
  {
    id: "dryfit-round-neck",
    name: "Dryfit Performance Round Neck Tee",
    category: "T-Shirts",
    moq: "25 pcs",
    fabric: "180 GSM Breathable Dryfit · Events & Marathons",
    colors: ["white", "black", "navy", "grey"],
    image: "/corporate/round-neck-white.jpg",
  },
  {
    id: "corporate-polo-tee",
    name: "Cotton & Tipping Collar Polo T-Shirt",
    category: "T-Shirts",
    moq: "20 pcs",
    fabric: "240 GSM Matty Pique · Cooltex & Cotton Polos",
    colors: ["navy", "coral", "forest", "grey", "white"],
    image: "/corporate/polo-tee.jpg",
  },
  {
    id: "oversized-crew-tee",
    name: "Oversized Drop-Shoulder T-Shirt",
    category: "T-Shirts",
    moq: "25 pcs",
    fabric: "260 GSM French Terry · Bio-Wash Finish",
    colors: ["black", "cream", "navy", "grey"],
    image: "/corporate/round-neck-black.jpg",
  },
  {
    id: "corporate-crew-sweatshirt",
    name: "Corporate Crewneck Sweatshirt",
    category: "T-Shirts",
    moq: "20 pcs",
    fabric: "300 GSM Pre-Shrunk Cotton Fleece",
    colors: ["white", "grey", "black", "navy"],
    image: "/corporate/sweatshirt-white.jpg",
  },
  {
    id: "corporate-hoodie",
    name: "Unisex Corporate Pullover Hoodie",
    category: "T-Shirts",
    moq: "20 pcs",
    fabric: "320 GSM Brushed Fleece · Embroidery & Print",
    colors: ["black", "navy", "grey", "cream"],
    image: "/corporate/hoodie-camel.jpg",
  },
  {
    id: "branded-coffee-mug",
    name: "Two-Tone Branded Coffee Mug",
    category: "Coffee Mugs",
    moq: "30 pcs",
    fabric: "330 ml Ceramic · Custom Logo & Name Print",
    colors: ["navy", "white", "black"],
    image: "/corporate/corp-mug.jpg",
  },
  {
    id: "matte-stoneware-mug",
    name: "Matte Finish Ceramic Mug",
    category: "Coffee Mugs",
    moq: "30 pcs",
    fabric: "350 ml Matte Stoneware · Gift Box Ready",
    colors: ["white", "cream", "black"],
    image: "/corporate/matte-mug.jpg",
  },
  {
    id: "stainless-vacuum-flask",
    name: "Insulated Matte Steel Flask",
    category: "Bottles",
    moq: "25 pcs",
    fabric: "500 ml Hot & Cold Double-Wall · Laser Engraved",
    colors: ["forest", "black", "navy"],
    image: "/corporate/bottle-steel.jpg",
  },
  {
    id: "copper-executive-bottle",
    name: "Executive Insulated Bottle",
    category: "Bottles",
    moq: "20 pcs",
    fabric: "600 ml Vacuum Insulated · Custom Engraving",
    colors: ["copper", "black", "navy"],
    image: "/corporate/bottle-copper.jpg",
  },
  {
    id: "executive-diary-pen",
    name: "Executive Leather Diary & Pen Set",
    category: "Diaries",
    moq: "25 sets",
    fabric: "Textured Leatherette + Metal Pen · Debossed Logo",
    colors: ["black", "navy"],
    image: "/corporate/corp-diary.jpg",
  },
  {
    id: "spiral-branded-notebook",
    name: "Spiral-Bound Event Notebook",
    category: "Diaries",
    moq: "50 pcs",
    fabric: "350 GSM Custom Cover · Wiro Bound",
    colors: ["white", "black"],
    image: "/corporate/spiral-notebook.jpg",
  },
  {
    id: "soft-touch-notebook",
    name: "Hardbound Executive Journal",
    category: "Diaries",
    moq: "25 pcs",
    fabric: "192 Ruled Pages · Ribbon Bookmark",
    colors: ["cream", "black", "navy"],
    image: "/corporate/diary-slate.jpg",
  },
  {
    id: "corporate-bags-set",
    name: "Personalized Corporate Laptop Bags",
    category: "Bags & Kits",
    moq: "20 pcs",
    fabric: "Water-Resistant Nylon & Leatherette · Custom Crest",
    colors: ["navy", "black"],
    image: "/corporate/corp-bags.jpg",
  },
  {
    id: "executive-backpack",
    name: "Executive Tech Backpack",
    category: "Bags & Kits",
    moq: "20 pcs",
    fabric: "15.6\" Padded Laptop Sleeve · Embroidered Logo",
    colors: ["navy", "black", "grey"],
    image: "/corporate/backpack.jpg",
  },
  {
    id: "canvas-tote-bag",
    name: "Heavyweight Canvas Tote Bag",
    category: "Bags & Kits",
    moq: "50 pcs",
    fabric: "12 oz Natural Cotton Canvas · Screen Printed",
    colors: ["cream", "black"],
    image: "/corporate/tote-bag.jpg",
  },
  {
    id: "welcome-kit-hamper",
    name: "Employee Onboarding Gift Box",
    category: "Bags & Kits",
    moq: "15 sets",
    fabric: "Diary + Mug + Pen + Custom Branded Box",
    colors: ["coral", "navy", "black"],
    image: "/corporate/gift-hamper.jpg",
  },
]

const ALL_SHOWCASE_IDS = [
  "custom-apparel-pack", // T-Shirt
  "corporate-polo-tee", // Polo T-Shirt
  "corporate-hoodie", // Hoodie
  "branded-coffee-mug", // Coffee Cup
  "stainless-vacuum-flask", // Bottle
  "executive-diary-pen", // Diary
  "corporate-bags-set", // Bag
  "welcome-kit-hamper", // Gift Box
]

const WHY_CHOOSE_US = [
  {
    step: "01",
    title: "Premium Materials Built to Last",
    text: "100% bio-wash combed cotton, 320 GSM brushed fleece, double-wall insulated steel, and textured vegan leatherette — merchandise your team actually uses.",
  },
  {
    step: "02",
    title: "Sharp Print, Embroidery & Engraving",
    text: "High-density screen printing, DTF transfers, multi-needle logo embroidery, and precision laser engraving tested for long-term wash and wear durability.",
  },
  {
    step: "03",
    title: "True Brand Colour Consistency",
    text: "Your logo, typography, and corporate colour palette stay uniform across apparel, drinkware, stationery, and onboarding gift boxes.",
  },
  {
    step: "04",
    title: "Seamless Bulk & Kit Fulfilment",
    text: "Dedicated sampling, custom gift-box assembly, and reliable timelines for conferences, employee onboarding, and client gifting across India.",
  },
]

function ProductVisual({ item, customLogo, customText, customColor }) {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <img
        src={item.image}
        alt={item.name}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      {(customLogo || customText) && (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-black/25 p-4 text-center"
          style={customColor ? { border: `4px solid ${customColor}` } : undefined}
        >
          {customLogo && (
            <img src={customLogo} alt="Custom logo" className="max-h-14 max-w-[110px] object-contain drop-shadow-md" />
          )}
          {customText && (
            <span className="bg-white/90 px-2.5 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-[#17172d] shadow-sm">
              {customText}
            </span>
          )}
        </div>
      )}
    </div>
  )
}

export default function Corporate() {
  usePageTitle("Mindfull Corporate · T-Shirts & Corporate Gifting")

  const customizerRef = useRef(null)

  const [activeCategory, setActiveCategory] = useState("All")
  const [selectedItem, setSelectedItem] = useState(CATALOG[0])
  const [showCustomizer, setShowCustomizer] = useState(false)
  const [showEnquiryModal, setShowEnquiryModal] = useState(false)

  // Optional customizer state
  const [customText, setCustomText] = useState("")
  const [customColor, setCustomColor] = useState("")
  const [logoUrl, setLogoUrl] = useState("")
  const [logoName, setLogoName] = useState("")

  // Enquiry Form State
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    quantity: "50",
    notes: "",
  })
  const [status, setStatus] = useState("idle")
  const [statusMessage, setStatusMessage] = useState("")

  const filteredCatalog =
    activeCategory === "All"
      ? ALL_SHOWCASE_IDS.map((id) => CATALOG.find((item) => item.id === id)).filter(Boolean)
      : CATALOG.filter((item) => item.category === activeCategory)

  const getItemColorName = (item) => {
    const key = item.colors[0]
    return SWATCHES[key]?.name || "Standard"
  }

  const handleSelectForEnquiry = (item) => {
    setSelectedItem(item)
    setStatus("idle")
    setStatusMessage("")
    setShowEnquiryModal(true)
  }

  const handleOpenCustomizer = (item) => {
    if (item) setSelectedItem(item)
    setShowCustomizer(true)
    setTimeout(() => {
      customizerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    }, 50)
  }

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setLogoName(file.name)
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === "string") setLogoUrl(reader.result)
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus("submitting")
    setStatusMessage("")

    const chosenColor = customColor || getItemColorName(selectedItem)

    const payload = {
      timestamp: new Date().toISOString(),
      name: form.name,
      company: form.company,
      email: form.email,
      phone: form.phone,
      quantity: form.quantity,
      product: selectedItem.name,
      category: selectedItem.category,
      customText: customText || "Standard Design",
      customColor: chosenColor,
      logoFile: logoName || "No custom logo",
      notes: form.notes,
      adminEmail: studio.email,
    }

    const webhookUrl = import.meta.env.VITE_CORPORATE_SHEET_WEBHOOK

    try {
      if (webhookUrl) {
        await fetch(webhookUrl, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        })
      }
      setStatus("sent")
      setStatusMessage(
        webhookUrl
          ? "Enquiry logged to Google Sheet & emailed to our corporate team."
          : "Enquiry ready! Click 'Send via Email' below or configure VITE_CORPORATE_SHEET_WEBHOOK for Google Sheets."
      )
    } catch {
      setStatus("error")
      setStatusMessage("Could not reach the sheet webhook. You can still send directly via Email below.")
    }
  }

  const chosenColorLabel = customColor || getItemColorName(selectedItem)

  const mailtoHref = `mailto:${studio.email}?subject=${encodeURIComponent(
    `Corporate Order Enquiry: ${selectedItem.name} (${form.company || form.name || "New Client"})`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nCompany: ${form.company}\nEmail: ${form.email}\nPhone: ${form.phone}\nQuantity: ${form.quantity}\n\nSelected Product: ${selectedItem.name}\nCategory: ${selectedItem.category}\nSelected Colour: ${chosenColorLabel}\nCustom Text: ${customText || "Standard"}\nUploaded Logo: ${logoName || "None"}\n\nNotes:\n${form.notes}`
  )}`

  return (
    <div className="bg-[#fffdf8]">
      {/* Full-Screen Corporate Header */}
      <header className="relative flex min-h-[calc(100dvh-64px)] items-center overflow-hidden border-b border-[#ded9ce] bg-[#f7f4ec] py-16 sm:min-h-[calc(100dvh-76px)] md:py-24">
        <img
          src="/corporate/hero-bg.jpg"
          alt="Corporate merchandise flatlay featuring T-shirts, polo, bottle, diary, mug, and tote bag"
          className="absolute inset-0 h-full w-full object-cover object-right"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#fffdf8]/95 via-[#fffdf8]/75 to-transparent lg:via-[#fffdf8]/45"
          aria-hidden="true"
        />
        <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16">
          <span className="eyebrow-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#17172d]">
            <span className="h-2 w-2 rounded-full bg-[#17172d]" />
            Mindfull Corporate
          </span>
          <h1 className="mt-6 max-w-3xl font-serif text-5xl leading-[0.96] font-semibold tracking-[-0.04em] text-[#17172d] sm:text-6xl md:text-7xl lg:text-8xl">
            Corporate T-shirts & gifting catalog.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-700 md:text-xl">
            Every item is custom-printed, embroidered, or engraved with your company logo and brand colours — from bio-wash cotton T-shirts, polos, and hoodies to ceramic mugs, insulated bottles, diaries, and corporate bags.
          </p>
        </div>
      </header>

      {/* Category Filter Bar (hidden when Customizer is open) */}
      {!showCustomizer && (
        <section className="w-full px-5 pt-10 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#ded9ce] pb-6">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat)
                    setShowCustomizer(false)
                  }}
                  className={`rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition-colors ${activeCategory === cat
                    ? "border-[#17172d] bg-[#17172d] text-white"
                    : "border-[#ded9ce] bg-white text-[#17172d] hover:border-[#17172d]"
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Exclusive Customizer View when open */}
      {showCustomizer && (
        <section ref={customizerRef} className="w-full px-5 py-12 sm:px-8 lg:px-12 xl:px-16 md:py-16">
          <div className="mb-6 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setShowCustomizer(false)}
              className="inline-flex items-center gap-2 rounded-full border border-[#17172d] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#17172d] transition-colors hover:bg-[#17172d] hover:text-white"
            >
              ← Back to Catalog
            </button>
          </div>

          <div className="grid gap-8 border border-[#17172d] bg-[#f7f5ef] p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="flex aspect-square max-h-72 w-full items-center justify-center border border-[#ded9ce] bg-white p-4">
              <ProductVisual
                item={selectedItem}
                customLogo={logoUrl}
                customText={customText}
                customColor={customColor}
              />
            </div>

            <div className="space-y-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#74738a]">
                  Custom Branding Studio · {selectedItem.name}
                </p>
                <h2 className="mt-1 text-2xl font-black tracking-tight text-[#17172d]">
                  Upload your logo or add custom text
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="custom-text" className="block text-xs font-bold uppercase tracking-wider text-[#17172d]">
                    Company / Event Text
                  </label>
                  <input
                    id="custom-text"
                    type="text"
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    placeholder="e.g. ACME CORP"
                    className="mt-1.5 w-full border border-[#ded9ce] bg-white px-3.5 py-2 text-sm focus:border-[#17172d] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="custom-logo" className="block text-xs font-bold uppercase tracking-wider text-[#17172d]">
                    Upload Logo (PNG / JPG / SVG)
                  </label>
                  <input
                    id="custom-logo"
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="mt-1.5 block w-full text-xs text-[#626174] file:mr-3 file:border file:border-[#17172d] file:bg-[#17172d] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white"
                  />
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#17172d]">Product Colour</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {Object.values(SWATCHES).map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setCustomColor(c.hex)}
                      className={`inline-flex items-center gap-1.5 border px-3 py-1 text-xs ${customColor === c.hex ? "border-[#17172d] bg-white font-bold" : "border-[#ded9ce] bg-white/70"
                        }`}
                    >
                      <span className="h-3 w-3 rounded-full border border-[#17172d]/20" style={{ backgroundColor: c.hex }} />
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleSelectForEnquiry(selectedItem)}
                className="rounded-full bg-[#17172d] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-[#2d2d44]"
              >
                Use This Custom Design & Enquire
              </button>
            </div>
          </div>
        </section>
      )}

      {/* E-Commerce Product Grid (hidden when Customizer is open) */}
      {!showCustomizer && (
        <section className="w-full px-5 py-10 sm:px-8 lg:px-12 xl:px-16 md:py-14">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredCatalog.map((item) => {
              const isSelected = selectedItem.id === item.id
              return (
                <article
                  key={item.id}
                  onClick={() => handleSelectForEnquiry(item)}
                  className={`group flex cursor-pointer flex-col justify-between border bg-white transition-all duration-200 ${isSelected ? "border-[#17172d] shadow-md" : "border-[#ded9ce] hover:border-[#17172d]"
                    }`}
                >
                  <div>
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#f7f5ef]">
                      <ProductVisual item={item} />
                    </div>

                    <div className="p-4">
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#74738a]">
                        {item.category}
                      </p>
                      <h3 className="mt-1 text-sm font-extrabold tracking-tight text-[#17172d]">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#626174]">{item.fabric}</p>
                    </div>
                  </div>

                  <div className="flex gap-2 border-t border-[#ded9ce] p-3">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleSelectForEnquiry(item)
                      }}
                      className="flex-1 rounded-full bg-[#17172d] px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#2d2d44]"
                    >
                      Select Design
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleOpenCustomizer(item)
                      }}
                      className="rounded-full border border-[#17172d] px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#17172d] transition-colors hover:bg-[#f7f5ef]"
                    >
                      Customize
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      )}

      {/* Why Choose Us For Custom Branding */}
      <section className="border-t border-[#ded9ce] bg-[#f7f5ef] py-16 md:py-24" aria-labelledby="why-corporate-heading">
        <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="max-w-3xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#74738a]">
              Why Choose Us
            </p>
            <h2
              id="why-corporate-heading"
              className="mt-4 text-3xl font-black leading-[1.02] tracking-[-0.04em] text-[#17172d] sm:text-5xl"
            >
              Built for brands that care how their merch feels.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#626174]">
              From a single executive gift kit to thousands of event tees, we handle fabric sourcing, custom branding, and quality checks under one roof.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((pillar) => (
              <div
                key={pillar.step}
                className="flex flex-col justify-between border border-[#ded9ce] bg-white p-7 transition-colors hover:border-[#17172d]"
              >
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center bg-[#ff805f] text-sm font-extrabold text-[#17172d]">
                    {pillar.step}
                  </span>
                  <h3 className="mt-6 text-lg font-extrabold tracking-tight text-[#17172d]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#626174]">
                    {pillar.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Enquiry Modal Window */}
      {showEnquiryModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#17172d]/70 p-4 backdrop-blur-xs"
          onClick={() => setShowEnquiryModal(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
        >
          <div
            className="relative max-h-[92dvh] w-full max-w-3xl overflow-y-auto border border-[#17172d] bg-[#fffdf8] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close enquiry window"
              onClick={() => setShowEnquiryModal(false)}
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#ded9ce] bg-white text-sm font-bold text-[#17172d] transition-colors hover:border-[#17172d] hover:bg-[#17172d] hover:text-white"
            >
              ✕
            </button>

            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#74738a]">
              Corporate Enquiry
            </p>
            <h2 id="enquiry-modal-title" className="mt-2 pr-10 text-2xl font-black tracking-[-0.03em] text-[#17172d] sm:text-3xl">
              Request a quote for this design.
            </h2>

            {/* Auto-Captured Exact Design Summary */}
            <div className="mt-5 flex flex-col gap-4 border border-[#ded9ce] bg-[#f7f5ef] p-4 sm:flex-row sm:items-center">
              <div className="h-24 w-24 shrink-0 overflow-hidden border border-[#ded9ce] bg-white">
                <ProductVisual
                  item={selectedItem}
                  customLogo={logoUrl}
                  customText={customText}
                  customColor={customColor}
                />
              </div>
              <div className="min-w-0 text-xs text-[#626174]">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#74738a]">
                  Selected Design (Auto-Included for Admin)
                </p>
                <p className="mt-1 text-base font-extrabold text-[#17172d]">
                  {selectedItem.name}
                </p>
                <p className="mt-0.5">
                  Category: <strong className="text-[#17172d]">{selectedItem.category}</strong> · {selectedItem.fabric}
                </p>
                {(customText || logoName || customColor) && (
                  <p className="mt-1 text-[#17172d]">
                    {customText ? `Text: "${customText}" · ` : ""}
                    {logoName ? `Logo: ${logoName} · ` : ""}
                    {customColor ? `Colour: ${customColor}` : ""}
                  </p>
                )}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="corp-name" className="block text-xs font-bold uppercase tracking-wider text-[#17172d]">
                  Your Name *
                </label>
                <input
                  id="corp-name"
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-1.5 w-full border border-[#ded9ce] bg-white px-3.5 py-2.5 text-sm focus:border-[#17172d] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="corp-company" className="block text-xs font-bold uppercase tracking-wider text-[#17172d]">
                  Company / Brand Name *
                </label>
                <input
                  id="corp-company"
                  required
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="mt-1.5 w-full border border-[#ded9ce] bg-white px-3.5 py-2.5 text-sm focus:border-[#17172d] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="corp-email" className="block text-xs font-bold uppercase tracking-wider text-[#17172d]">
                  Work Email *
                </label>
                <input
                  id="corp-email"
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-1.5 w-full border border-[#ded9ce] bg-white px-3.5 py-2.5 text-sm focus:border-[#17172d] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="corp-phone" className="block text-xs font-bold uppercase tracking-wider text-[#17172d]">
                  Phone / WhatsApp *
                </label>
                <input
                  id="corp-phone"
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="mt-1.5 w-full border border-[#ded9ce] bg-white px-3.5 py-2.5 text-sm focus:border-[#17172d] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="corp-qty" className="block text-xs font-bold uppercase tracking-wider text-[#17172d]">
                  Estimated Quantity
                </label>
                <input
                  id="corp-qty"
                  type="number"
                  min="1"
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                  className="mt-1.5 w-full border border-[#ded9ce] bg-white px-3.5 py-2.5 text-sm focus:border-[#17172d] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="corp-notes" className="block text-xs font-bold uppercase tracking-wider text-[#17172d]">
                  Additional Notes
                </label>
                <textarea
                  id="corp-notes"
                  rows={2}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Sizes, delivery timeline, or packaging preferences..."
                  className="mt-1.5 w-full border border-[#ded9ce] bg-white px-3.5 py-2.5 text-sm focus:border-[#17172d] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2 flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="rounded-full bg-[#17172d] px-7 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#2d2d44] disabled:opacity-60"
                >
                  {status === "submitting" ? "Sending..." : "Submit Enquiry"}
                </button>

                <a
                  href={mailtoHref}
                  className="rounded-full border border-[#17172d] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#17172d] transition-colors hover:bg-[#17172d] hover:text-white"
                >
                  Send via Email
                </a>
              </div>

              {statusMessage && (
                <p className="sm:col-span-2 border border-[#ded9ce] bg-[#f7f5ef] p-3 text-sm font-medium text-[#17172d]">
                  {statusMessage}
                </p>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
