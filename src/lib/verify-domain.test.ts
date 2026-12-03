import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import {
  BUILDING_SPECS,
  FLOORPLAN_HOTSPOTS,
  KPR_DOCUMENTS_MAP,
  KPR_TENORS,
  PROFESSION_TABS,
  SITE_CONFIG,
} from "../data/propertyData.ts";
import { buildSurveiWhatsAppUrl, formatRupiah } from "./whatsapp.ts";

test("FLOORPLAN_HOTSPOTS has 5 rooms with coordinates within 5..95", () => {
  assert.equal(FLOORPLAN_HOTSPOTS.length, 5);

  for (const room of FLOORPLAN_HOTSPOTS) {
    assert.ok(
      room.xPercent >= 5 && room.xPercent <= 95,
      `${room.id} xPercent (${room.xPercent}) out of bounds`,
    );
    assert.ok(
      room.yPercent >= 5 && room.yPercent <= 95,
      `${room.id} yPercent (${room.yPercent}) out of bounds`,
    );
    assert.ok(room.materials.length > 0, `${room.id} must have materials`);
  }
});

test("FLOORPLAN_HOTSPOTS room inspiration images exist with valid JPEG signatures", () => {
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

  for (const room of FLOORPLAN_HOTSPOTS) {
    assert.equal(room.images.length, 1, `${room.id} must have 1 image`);

    for (const image of room.images) {
      const filePath = path.join(process.cwd(), "public", image.src);
      assert.ok(fs.existsSync(filePath), `Missing room image: ${filePath}`);

      const buffer = fs.readFileSync(filePath);
      assert.ok(buffer.length > 3, `Empty room image: ${filePath}`);
      assert.deepEqual(
        [buffer[0], buffer[1], buffer[2]],
        [0xff, 0xd8, 0xff],
        `Invalid JPEG signature for ${image.src}`,
      );
    }
  }
});

test("BUILDING_SPECS has 12 SNI specs, uses 2200 VA, and contains no kva typo", () => {
  assert.equal(BUILDING_SPECS.length, 12);

  const powerSpec = BUILDING_SPECS.find((spec) =>
    spec.label.toLowerCase().includes("daya listrik"),
  );
  assert.ok(powerSpec, "Daya Listrik spec must exist");
  assert.equal(powerSpec.value, "2200 VA");

  for (const spec of BUILDING_SPECS) {
    assert.equal(
      spec.value.toLowerCase().includes("kva"),
      false,
      `Found kva typo in ${spec.label}: ${spec.value}`,
    );
  }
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

test("KPR_TENORS has 3 options with 20-year favorite at Rp 1.045.700", () => {
  assert.equal(KPR_TENORS.length, 3);

  const favorite = KPR_TENORS.find((tenor) => tenor.years === 20);
  assert.ok(favorite, "20-year tenor must exist");
  assert.equal(favorite.isFavorite, true);
  assert.equal(favorite.monthlyInstallment, 1_045_700);
  assert.equal(formatRupiah(favorite.monthlyInstallment), "Rp 1.045.700");
});

test("buildSurveiWhatsAppUrl builds properly encoded WhatsApp URL with context", () => {
  const url = buildSurveiWhatsAppUrl({
    tenorYears: 20,
    monthlyInstallment: 1_045_700,
    professionLabel: "PNS / ASN",
    readyDocs: 5,
    totalDocs: 9,
  });

  assert.ok(url.startsWith("https://wa.me/628112049804?text="));

  const encodedQuery = url.split("?text=")[1];
  const decodedText = decodeURIComponent(encodedQuery);

  assert.ok(decodedText.includes("Tenor 20 Tahun"));
  assert.ok(decodedText.includes("Rp 1.045.700"));
  assert.ok(decodedText.includes("PNS / ASN"));
  assert.ok(decodedText.includes("5/9 berkas siap"));
});

test("All 7 local image assets exist with valid PNG/WEBP binary signatures", () => {
  const assetPaths = Object.values(SITE_CONFIG.assets);
  assert.equal(assetPaths.length, 7);

  for (const assetPath of assetPaths) {
    const filePath = path.join(process.cwd(), "public", assetPath);
    assert.ok(fs.existsSync(filePath), `Missing asset: ${filePath}`);

    const buffer = fs.readFileSync(filePath);
    assert.ok(buffer.length > 0, `Empty asset: ${filePath}`);

    if (assetPath.endsWith(".png")) {
      const pngMagic = buffer.subarray(0, 8);
      assert.deepEqual(
        [...pngMagic],
        [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a],
        `Invalid PNG signature for ${assetPath}`,
      );
    } else if (assetPath.endsWith(".webp")) {
      const riff = buffer.subarray(0, 4).toString("ascii");
      const webp = buffer.subarray(8, 12).toString("ascii");
      assert.equal(riff, "RIFF", `Invalid RIFF header for ${assetPath}`);
      assert.equal(webp, "WEBP", `Invalid WEBP header for ${assetPath}`);
    }
  }
});
