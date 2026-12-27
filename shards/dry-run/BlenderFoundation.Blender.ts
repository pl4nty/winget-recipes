const BASE = 'https://download.blender.org/release/';

const compare = (a: string, b: string) => {
	const x = a.split('.').map(Number);
	const y = b.split('.').map(Number);
	for (let i = 0; i < Math.max(x.length, y.length); i++) {
		const d = (x[i] ?? 0) - (y[i] ?? 0);
		if (d) return d;
	}
	return 0;
};

const text = async (url: string) => {
	const response = await fetch(url);
	if (!response.ok) throw new Error(`GET ${url} returned ${response.status}`);
	return response.text();
};

export default defineShard({
	strategy: async () => {
		// Releases live in per-series folders (Blender5.3/); pick the newest series that has Windows MSIs
		const series = [...(await text(BASE)).matchAll(/href="Blender(\d+\.\d+)\/"/gi)]
			.map((m) => m[1]!)
			.sort(compare)
			.reverse();

		for (const s of series) {
			const listing = await text(`${BASE}Blender${s}/`);
			const versions = [...listing.matchAll(/href="blender-(\d+(?:\.\d+)+)-windows-x64\.msi"/gi)]
				.map((m) => m[1]!)
				.sort(compare);
			const version = versions.at(-1);
			if (!version) continue;

			return { version, data: { s } };
		}
		throw new Error('No Blender Windows MSI found');
	},
	urls: ({ version, data: { s } }) => [
		`${BASE}Blender${s}/blender-${version}-windows-x64.msi`,
		`${BASE}Blender${s}/blender-${version}-windows-arm64.msi`,
	],
});
