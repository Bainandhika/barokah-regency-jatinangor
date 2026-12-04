import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import {
  BUILDING_SPECS,
  COST_BREAKDOWN,
  FLPP_FAQ,
  FLOORPLAN_HOTSPOTS,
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

test("FLOORPLAN_HOTSPOTS has 5 non-overlapping rooms inside 600x1000 lot with Pin 5 at rear", () => {
  assert.equal(FLOORPLAN_HOTSPOTS.length, 5);

  for (const room of FLOORPLAN_HOTSPOTS) {
    const { x, y, w, h } = room.rect;
    assert.ok(x >= 0 && x + w <= 600, `${room.id} X bounds invalid`);
    assert.ok(y >= 0 && y + h <= 1000, `${room.id} Y bounds invalid`);
    assert.ok(w >= 120 && h >= 120, `${room.id} too small for mobile tap target`);
    assert.ok(room.materials.length > 0, `${room.id} must have materials`);
  }

  for (let i = 0; i < FLOORPLAN_HOTSPOTS.length; i++) {
    for (let j = i + 1; j < FLOORPLAN_HOTSPOTS.length; j++) {
      const a = FLOORPLAN_HOTSPOTS[i].rect;
      const b = FLOORPLAN_HOTSPOTS[j].rect;
      const overlaps =
        a.x < b.x + b.w &&
        a.x + a.w > b.x &&
        a.y < b.y + b.h &&
        a.y + a.h > b.y;
      assert.equal(
        overlaps,
        false,
        `Rooms ${FLOORPLAN_HOTSPOTS[i].id} and ${FLOORPLAN_HOTSPOTS[j].id} overlap`,
      );
    }
  }

  const dapur = FLOORPLAN_HOTSPOTS.find((r) => r.id === "dapur");
  assert.ok(dapur, "dapur room must exist");
  assert.equal(dapur.rect.y, 0, "Pin 5 (dapur) must sit in the rear yard zone");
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

test("BUILDING_SPECS has 12 SNI specs, spotlights 2200 VA, and fixes Submersible wording", () => {
  assert.equal(BUILDING_SPECS.length, 12);

  const powerSpec = BUILDING_SPECS.find((spec) =>
    spec.label.toLowerCase().includes("daya listrik"),
  );
  assert.ok(powerSpec, "Daya Listrik spec must exist");
  assert.equal(powerSpec.value, "2200 VA");
  assert.equal(powerSpec.highlight, true);

  const waterSpec = BUILDING_SPECS.find((spec) =>
    spec.label.toLowerCase().includes("sumber air"),
  );
  assert.ok(waterSpec, "Sumber Air spec must exist");
  assert.equal(waterSpec.value, "Artesis / Submersible");

  for (const spec of BUILDING_SPECS) {
    assert.equal(
      spec.value.toLowerCase().includes("kva"),
      false,
      `Found kva typo in ${spec.label}: ${spec.value}`,
    );
  }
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
