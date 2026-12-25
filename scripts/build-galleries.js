const path = require("path");
const REPO = path.resolve(__dirname, "..");
const sharp = require(path.join(REPO, "node_modules", "sharp"));
const fs = require("fs");

// Source = raw originals. They are NOT kept on disk (see photo-check.js).
// Before a full rebuild, re-pull them from Drive into PHOTO_SRC using your own
// rclone remote (the folder is pinned by ID, so any drive remote works):
//   rclone copy "Google Drive,root_folder_id=18St4jcZhdvKx-nkbADt6_DX5uSNYenxJ:" \
//     /tmp/sbabhinav-photos --transfers=8 --drive-acknowledge-abuse \
//     --ignore-case --include "*.jpg" --include "*.jpeg"
// then:  PHOTO_SRC=/tmp/sbabhinav-photos node scripts/build-galleries.js
const SRC = process.env.PHOTO_SRC || "/tmp/sbabhinav-photos";
const PUB = path.join(REPO, "public", "projects");
const MANIFEST = path.join(REPO, "src", "data", "projects.ts");
const SLIDES_MANIFEST = path.join(REPO, "src", "data", "slideshows.ts");

// keyed by the exact top-level dir name (prefix match for the suffixed ones)
const CFG = [
	{
		match: "AMIT X ANUJ",
		slug: "amit-anuj",
		name: "Amit & Anuj",
		category: "Mehendi & Haldi",
		location: "Dharamshala, Himachal Pradesh",
		cover: "_Q5A3810.jpg",
		featured: true
	},
	{
		match: "Tenzin X dev",
		slug: "tenzin-dev",
		name: "Tenzin & Dev",
		category: "Mehendi & Haldi",
		location: "Manali, Himachal Pradesh",
		cover: "DSC03435.jpg",
		featured: true
	},
	{
		match: "Sofia x Sameer",
		slug: "sofia-sameer",
		name: "Sofia & Sameer",
		category: "Wedding",
		location: "Manali, Himachal Pradesh",
		cover: "A (444).jpg",
		featured: true
	},
	{
		match: "NEHA MATERNITY",
		slug: "neha-maternity",
		name: "Neha — Maternity",
		category: "Maternity",
		location: "Shimla, Himachal Pradesh",
		cover: "RUV00061.jpg",
		featured: false
	},
	{
		match: "Mehak X Ankit",
		slug: "mehak-ankit",
		name: "Mehak & Ankit",
		category: "Wedding",
		location: "Dehradun, Uttarakhand",
		cover: "RUV07471.jpg",
		featured: false
	},
	{
		match: "Akshay x Shreya",
		slug: "akshay-shreya",
		name: "Akshay & Shreya",
		category: "Pre-Wedding",
		location: "Shimla, Himachal Pradesh",
		cover: "RUV00348.jpg",
		featured: false
	},
	{
		match: "Akanksha Weds Amey",
		slug: "akanksha-amey",
		name: "Akanksha & Amey",
		category: "Wedding",
		location: "Triyuginarayan Temple, Uttarakhand",
		cover: "RUV04016.jpg",
		featured: false
	},
	{
		match: "Praduman X Kirti",
		slug: "praduman-kirti",
		name: "Praduman & Kirti",
		category: "Ring Ceremony",
		location: "Dharamshala, Himachal Pradesh",
		cover: "_DSC0812.jpg",
		exclude: ["_DSC0812 copy.jpg", "_DSC9300(1) copy.jpg"], // near-duplicate edits
		featured: false
	},
];

// Drive folders whose photos, in filename order, become a slideshow on the home page.
const SLIDESHOWS = [
	{dir: "Slide", name: "heroSlides", out: "hero", width: 2560},
	{dir: "Slide 2", name: "momentSlides", out: "moments", width: 1600},
];

// Standalone images used by the CTA, footer, service and price pages. They are
// keyed by original filename because gallery numbers shift when photos are added.
const SITE_PHOTOS = [
	{out: "prewedding-banner.jpg", slug: "sofia-sameer", source: "A (607).jpg", width: 2400},
	{out: "cta.jpg", slug: "sofia-sameer", source: "A (409).jpg", width: 2560, height: 1440},
	{out: "service-wedding.jpg", slug: "tenzin-dev", source: "RUV00593.jpg", width: 2400},
	{out: "service-prewedding.jpg", slug: "sofia-sameer", source: "A (244).jpg", width: 1600},
	{out: "service-films.jpg", slug: "sofia-sameer", source: "A (192).jpg", width: 1600, height: 2000, position: "bottom"},
	{out: "service-maternity.jpg", slug: "neha-maternity", source: "RUV00061.jpg", width: 2400},
	{out: "service-mehendi.jpg", slug: "tenzin-dev", source: "DSC02132.jpg", width: 2400},
];

function listJpgs(dir) {
	const out = [];
	(function walk(p) {
		for (const f of fs.readdirSync(p).sort()) {
			if (f.startsWith(".")) continue; // macOS writes "._photo.jpg" files on external drives
			const fp = path.join(p, f);
			if (fs.statSync(fp).isDirectory()) walk(fp);
			else if (/\.jpe?g$/i.test(f)) out.push(fp);
		}
	})(dir);
	return out;
}

(async () => {
	const topDirs = fs.readdirSync(SRC).filter(d => fs.statSync(path.join(SRC, d)).isDirectory());
	const projects = [];

	// Stop before writing anything: a missing folder would drop that couple from the site.
	const isKnown = d => SLIDESHOWS.some(s => s.dir === d) || CFG.some(c => d.startsWith(c.match));
	const unknown = topDirs.filter(d => !isKnown(d));
	const missing = [
		...SLIDESHOWS.map(s => s.dir).filter(dir => !topDirs.includes(dir)),
		...CFG.map(c => c.match).filter(match => !topDirs.some(d => d.startsWith(match)))
	];
	if (unknown.length || missing.length) {
		throw new Error(`Folders in ${SRC} don't match CFG and SLIDESHOWS. Not configured: ${unknown.join(", ") || "none"}. Missing: ${missing.join(", ") || "none"}.`);
	}

	const slideshows = [];
	for (const {dir, name, out, width} of SLIDESHOWS) {
		const outDir = path.join(PUB, out);
		fs.rmSync(outDir, {recursive: true, force: true});
		fs.mkdirSync(outDir, {recursive: true});
		const slides = [];
		for (const [i, file] of listJpgs(path.join(SRC, dir)).entries()) {
			const filename = `${String(i + 1).padStart(3, "0")}.jpg`;
			const info = await sharp(file).rotate().resize({width, withoutEnlargement: true})
				.jpeg({quality: 80, mozjpeg: true, progressive: true}).toFile(path.join(outDir, filename));
			slides.push({src: `/projects/${out}/${filename}`, width: info.width, height: info.height});
		}
		if (!slides.length) throw new Error(`No JPG photos in "${dir}".`);
		slideshows.push(`export const ${name}: Slide[] = ${JSON.stringify(slides, null, 2)};\n`);
		console.log(`${dir.padEnd(18)} ${String(slides.length).padStart(3)} slides`);
	}
	fs.writeFileSync(SLIDES_MANIFEST, `// AUTO-GENERATED by build-galleries.js — do not edit by hand.
export type Slide = { src: string; width: number; height: number };

${slideshows.join("\n")}`);

	for (const cfg of CFG) {
		const dir = topDirs.find(d => d.startsWith(cfg.match));
		const files = listJpgs(path.join(SRC, dir)).filter(f => !cfg.exclude?.includes(path.basename(f)));

		for (const {out, source, width, height, position} of SITE_PHOTOS.filter(p => p.slug === cfg.slug)) {
			const original = files.find(f => path.basename(f) === source);
			if (!original) throw new Error(`${out}: "${source}" not found in "${dir}". Update SITE_PHOTOS or re-pull the folder.`);
			await sharp(original).rotate().resize({width, height, position, withoutEnlargement: true})
				.jpeg({quality: 80, mozjpeg: true, progressive: true}).toFile(path.join(PUB, out));
			console.log(`${out} <- ${cfg.slug}/${source}`);
		}

		// put the cover image first if configured
		if (cfg.cover) {
			const ci = files.findIndex(f => path.basename(f) === cfg.cover);
			if (ci > 0) {
				const [c] = files.splice(ci, 1);
				files.unshift(c);
			}
		}

		const tDir = path.join(PUB, cfg.slug, "t");
		const fDir = path.join(PUB, cfg.slug, "f");
		// Clear old output so photos removed from an album stop being published.
		for (const outDir of [tDir, fDir]) {
			fs.rmSync(outDir, {recursive: true, force: true});
			fs.mkdirSync(outDir, {recursive: true});
		}

		const photos = [];
		for (let i = 0; i < files.length; i++) {
			const n = String(i + 1).padStart(3, "0");
			const thumbRel = `/projects/${cfg.slug}/t/${n}.jpg`;
			const fullRel = `/projects/${cfg.slug}/f/${n}.jpg`;
			await sharp(files[i]).rotate().resize(640, null, {withoutEnlargement: true})
				.jpeg({quality: 72, mozjpeg: true, progressive: true}).toFile(path.join(tDir, `${n}.jpg`));
			const info = await sharp(files[i]).rotate().resize(1600, null, {withoutEnlargement: true})
				.jpeg({quality: 80, mozjpeg: true, progressive: true}).toFile(path.join(fDir, `${n}.jpg`));
			photos.push({thumb: thumbRel, full: fullRel, w: info.width, h: info.height});
		}

		// dedicated cover (crop-friendly, medium res) from photos[0]
		const coverRel = `/projects/${cfg.slug}/cover.jpg`;
		await sharp(files[0]).rotate().resize(1200, null, {withoutEnlargement: true})
			.jpeg({quality: 80, mozjpeg: true, progressive: true}).toFile(path.join(PUB, cfg.slug, "cover.jpg"));

		projects.push({
			slug: cfg.slug, name: cfg.name, category: cfg.category, location: cfg.location,
			featured: cfg.featured, cover: coverRel, count: photos.length, photos
		});
		console.log(`${cfg.slug.padEnd(18)} ${String(photos.length).padStart(3)} photos  ${cfg.featured ? "[featured]" : ""}`);
	}

	const ts = `// AUTO-GENERATED by build-galleries.js — do not edit by hand.
export type Photo = { thumb: string; full: string; w: number; h: number };
export type Project = {
  slug: string;
  name: string;
  category: string;
  location: string;
  featured: boolean;
  cover: string;
  count: number;
  photos: Photo[];
};

export const projects: Project[] = ${JSON.stringify(projects, null, 2)};

export const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
`;
	fs.mkdirSync(path.dirname(MANIFEST), {recursive: true});
	fs.writeFileSync(MANIFEST, ts);
	const totBytes = projects.reduce((a, p) => a + p.count, 0);
	console.log(`\nTOTAL: ${projects.length} projects, ${totBytes} photos. Manifest -> ${MANIFEST}`);
})();
