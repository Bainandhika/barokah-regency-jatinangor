import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import {
  BUILDING_SPECS,
  COST_BREAKDOWN,
  FLPP_FAQ,
  FLOORPLAN_HOTSPOTS,
  HOUSING_FACILITIES,
  INFRASTRUCTURE_AMENITIES,
  KPR_DOCUMENTS_MAP,
  KPR_SUMMARY,
  KPR_TENORS,
  OFFICIAL_BANK_ACCOUNT,
  PROFESSION_TABS,
  SITE_CONFIG,
} from "../data/propertyData.ts";
import {
  buildSharelocWhatsAppUrl,
  buildSurveiWhatsAppUrl,
  formatRupiah,
} from "./whatsapp.ts";

function assertValidWebp(filePath: string, label: string): number {
  assert.ok(fs.existsSync(filePath), `Missing asset: ${filePath}`);
  const buffer = fs.readFileSync(filePath);
  assert.ok(buffer.length > 12, `Empty asset: ${filePath}`);
  const riff = buffer.subarray(0, 4).toString("ascii");
  const webp = buffer.subarray(8, 12).toString("ascii");
  assert.equal(riff, "RIFF", `Invalid RIFF header for ${label}`);
  assert.equal(webp, "WEBP", `Invalid WEBP header for ${label}`);
  return buffer.length;
}

test("FLOORPLAN_HOTSPOTS has 5 well-spaced pins inside denah-rumah.webp bounds", () => {
  assert.equal(FLOORPLAN_HOTSPOTS.length, 5);
  assert.equal(SITE_CONFIG.assets.floorplan, "/images/denah-rumah.webp");

  for (const room of FLOORPLAN_HOTSPOTS) {
    assert.ok(
      room.xPercent >= 15 && room.xPercent <= 85,
      `${room.id} xPercent (${room.xPercent}) out of bounds`,
    );
    assert.ok(
      room.yPercent >= 12 && room.yPercent <= 60,
      `${room.id} yPercent (${room.yPercent}) out of bounds`,
    );
    assert.ok(room.materials.length > 0, `${room.id} must have materials`);
  }

  for (let i = 0; i < FLOORPLAN_HOTSPOTS.length; i++) {
    for (let j = i + 1; j < FLOORPLAN_HOTSPOTS.length; j++) {
      const a = FLOORPLAN_HOTSPOTS[i];
      const b = FLOORPLAN_HOTSPOTS[j];
      const dist = Math.hypot(a.xPercent - b.xPercent, a.yPercent - b.yPercent);
      assert.ok(
        dist >= 12,
        `Pins ${a.id} and ${b.id} are too close (${dist.toFixed(1)}%)`,
      );
    }
  }
});

test("FLOORPLAN_HOTSPOTS room inspiration images are compressed WebP totaling < 400 KB", () => {
  const expectedRooms = [
    "dapur",
    "kamar-tidur-2",
    "kamar-mandi",
    "kamar-tidur-1",
    "ruang-tamu",
  ];

  assert.deepEqual(
    FLOORPLAN_HOTSPOTS.map((room) => room.id).sort(),
    [...expectedRooms].sort(),
  );

  let totalBytes = 0;
  for (const room of FLOORPLAN_HOTSPOTS) {
    assert.equal(room.images.length, 1, `${room.id} must have 1 image`);

    for (const image of room.images) {
      assert.ok(image.src.endsWith(".webp"), `${image.src} should be WebP`);
      const filePath = path.join(process.cwd(), "public", image.src);
      totalBytes += assertValidWebp(filePath, image.src);
    }
  }

  assert.ok(
    totalBytes < 400 * 1024,
    `Room WebP total (${totalBytes} B) must be under 400 KB`,
  );
});

test("BUILDING_SPECS has 11 specs matching brochure and removes stale room/building wording", () => {
  assert.equal(BUILDING_SPECS.length, 11);

  const specByLabel = Object.fromEntries(
    BUILDING_SPECS.map((spec) => [spec.label, spec]),
  );

  assert.equal(specByLabel["Listrik"]?.value, "1300 Watt");
  assert.ok(!specByLabel["Listrik"]?.highlight);
  assert.equal(specByLabel["Air"]?.value, "Artesis");
  assert.equal(specByLabel["Kusen"]?.value, "Aluminium");
  assert.equal(specByLabel["Lantai"]?.value, "Keramik 40×40");
  assert.equal(specByLabel["Genteng"]?.value, "Metal");

  const staleTerms = ["2200", "mahoni", "30×30", "submersible", "kva"];
  for (const spec of BUILDING_SPECS) {
    const val = spec.value.toLowerCase();
    for (const term of staleTerms) {
      assert.equal(
        val.includes(term),
        false,
        `Found stale term "${term}" in ${spec.label}: ${spec.value}`,
      );
    }
  }

  for (const room of FLOORPLAN_HOTSPOTS) {
    for (const mat of room.materials) {
      const lower = mat.toLowerCase();
      for (const term of staleTerms) {
        assert.equal(
          lower.includes(term),
          false,
          `Found stale term "${term}" in ${room.id} material: ${mat}`,
        );
      }
    }
  }
});

test("HOUSING_FACILITIES and INFRASTRUCTURE_AMENITIES match brochure items", () => {
  assert.equal(HOUSING_FACILITIES.length, 5);
  assert.ok(HOUSING_FACILITIES.includes("One Gate System"));
  assert.ok(HOUSING_FACILITIES.includes("Drainase Tertutup"));

  assert.equal(INFRASTRUCTURE_AMENITIES.length, 4);
  assert.ok(INFRASTRUCTURE_AMENITIES.includes("Masjid"));
  assert.ok(INFRASTRUCTURE_AMENITIES.includes("Playground"));
  assert.ok(INFRASTRUCTURE_AMENITIES.includes("Area Olahraga"));
});

test("COST_BREAKDOWN sums transparently to Rp 10.000.000, matches simulator DP, and removes JBR", () => {
  const sum = COST_BREAKDOWN.reduce((acc, item) => acc + item.amount, 0);
  assert.equal(sum, 10_000_000);

  const dpItem = COST_BREAKDOWN.find((item) =>
    item.label.toLowerCase().includes("uang muka"),
  );
  assert.ok(dpItem, "DP row must exist in COST_BREAKDOWN");
  assert.equal(dpItem.amount, KPR_SUMMARY.downPayment);

  assert.equal(OFFICIAL_BANK_ACCOUNT.receiptEntity.includes("JBR"), false);
  assert.equal(OFFICIAL_BANK_ACCOUNT.securityNote.includes("JBR"), false);
  assert.ok(
    OFFICIAL_BANK_ACCOUNT.securityNote.includes("Barokah Regency Jatinangor"),
  );
});

test("PROFESSION_TABS document counts match 9 (PNS), 8 (Swasta), and 10 (Wiraswasta)", () => {
  const counts = Object.fromEntries(
    PROFESSION_TABS.map((tab) => [tab.key, tab.documentIds.length]),
  );

  assert.equal(counts.pns, 9);
  assert.equal(counts.swasta, 8);
  assert.equal(counts.wiraswasta, 10);

  for (const tab of PROFESSION_TABS) {
    for (const docId of tab.documentIds) {
      assert.ok(
        KPR_DOCUMENTS_MAP[docId],
        `Document id "${docId}" missing from KPR_DOCUMENTS_MAP`,
      );
    }
  }
});

test("KPR_TENORS has 3 options with 20-year favorite at Rp\\u00A01.045.700", () => {
  assert.equal(KPR_TENORS.length, 3);

  const favorite = KPR_TENORS.find((tenor) => tenor.years === 20);
  assert.ok(favorite, "20-year tenor must exist");
  assert.equal(favorite.isFavorite, true);
  assert.equal(favorite.monthlyInstallment, 1_045_700);
  assert.equal(formatRupiah(favorite.monthlyInstallment), "Rp\u00A01.045.700");
});

test("buildSurveiWhatsAppUrl omits cold checklist/tenor noise when untouched and includes context when provided", () => {
  const coldUrl = buildSurveiWhatsAppUrl();
  assert.ok(coldUrl.startsWith("https://wa.me/628112049804?text="));
  const coldDecoded = decodeURIComponent(coldUrl.split("?text=")[1]);
  assert.equal(coldDecoded.includes("PNS"), false);
  assert.equal(coldDecoded.includes("berkas"), false);
  assert.equal(coldDecoded.includes("Tenor"), false);

  const warmUrl = buildSurveiWhatsAppUrl({
    tenorYears: 20,
    monthlyInstallment: 1_045_700,
    professionLabel: "PNS / ASN",
    readyDocs: 5,
    totalDocs: 9,
  });
  const warmDecoded = decodeURIComponent(warmUrl.split("?text=")[1]);
  assert.ok(warmDecoded.includes("Tenor 20 Tahun"));
  assert.ok(warmDecoded.includes("Rp\u00A01.045.700"));
  assert.ok(warmDecoded.includes("PNS / ASN"));
  assert.ok(warmDecoded.includes("5/9 berkas siap"));

  const sharelocUrl = buildSharelocWhatsAppUrl();
  assert.ok(sharelocUrl.startsWith("https://wa.me/628112049804?text="));
  assert.ok(
    decodeURIComponent(sharelocUrl.split("?text=")[1])
      .toLowerCase()
      .includes("shareloc"),
  );
});

test("FLPP_FAQ has 4 concise questions", () => {
  assert.equal(FLPP_FAQ.length, 4);
  for (const item of FLPP_FAQ) {
    assert.ok(item.question.length > 10);
    assert.ok(item.answer.length > 30);
  }
});

test("All local SITE_CONFIG.assets exist as valid WEBP and logo-whatsapp.png is removed", () => {
  const assetPaths = new Set(Object.values(SITE_CONFIG.assets));
  assert.ok(assetPaths.size >= 7);

  for (const assetPath of assetPaths) {
    assert.ok(assetPath.endsWith(".webp"), `${assetPath} should be WebP`);
    const filePath = path.join(process.cwd(), "public", assetPath);
    assertValidWebp(filePath, assetPath);
  }

  assert.equal(
    fs.existsSync(path.join(process.cwd(), "public", "images", "logo-whatsapp.png")),
    false,
    "logo-whatsapp.png must be deleted in favor of inline SVG",
  );
});
