// The vendor publishes no listing or feed for Colibri betas. Datacolor's
// download page links the newest stable build, and betas sit on the same CDN as
// Colibri_<next>-beta.<n>.exe (older betas are removed). The page can lag behind
// the CDN (26.2.0 while 26.3.0 was out), so this probes the CDN for newer stable
// builds, then probes the next patch, the patch after it and the next minor for
// beta builds. Upstream versions the beta as <next>.<n>.
const page =
	'https://www.datacolor.com/business-solutions/customer-support/colibri-software-downloads/';
const url = (base: string, beta: number) =>
	`https://cdn.matchmycolor.com/colibri/${base}/Colibri_${base}-beta.${beta}.exe`;
const stableUrl = (version: string) =>
	`https://cdn.matchmycolor.com/colibri/${version}/Colibri_${version}.exe`;
const maxBeta = 150;

const exists = async (target: string) => {
	try {
		const response = await fetch(target, { method: 'HEAD' });
		return response.ok;
	} catch {
		return false;
	}
};

export default defineShard({
	strategy: async () => {
		const html = await fetch(page).then((response) => response.text());
		const listed = [...html.matchAll(/cdn\.matchmycolor\.com\/colibri\/(\d+\.\d+\.\d+)\/Colibri_/g)]
			.map((m) => m[1])
			.sort(Anthelion.compareVersions)
			.at(-1);
		if (!listed) throw new Error('No stable Colibri build found');
		const [listedMajor, listedMinor] = listed.split('.').map(Number);
		const releases = [
			...Array.from({ length: 6 }, (_, i) => `${listedMajor}.${listedMinor + i}`),
			...Array.from({ length: 4 }, (_, i) => `${listedMajor + 1}.${i}`),
		].flatMap((release) => Array.from({ length: 5 }, (_, patch) => `${release}.${patch}`));
		const published = await Promise.all(
			releases.map(async (version) => ((await exists(stableUrl(version))) ? [version] : [])),
		);
		const stable = [listed, ...published.flat()].sort(Anthelion.compareVersions).at(-1)!;
		const [major, minor, patch] = stable.split('.').map(Number);
		const bases = [
			`${major}.${minor}.${patch + 1}`,
			`${major}.${minor}.${patch + 2}`,
			`${major}.${minor + 1}.0`,
		];

		const candidates = bases.flatMap((base) =>
			Array.from({ length: maxBeta }, (_, i) => ({ base, beta: i + 1 })),
		);
		const found = (
			await Promise.all(
				candidates.map(async (candidate) =>
					(await exists(url(candidate.base, candidate.beta))) ? candidate : undefined,
				),
			)
		).filter((candidate) => candidate !== undefined);
		if (found.length === 0) throw new Error(`No Colibri beta found after ${stable}`);
		const latest = found
			.map((candidate) => ({ ...candidate!, version: `${candidate!.base}.${candidate!.beta}` }))
			.sort((a, b) => Anthelion.compareVersions(a.version, b.version))
			.at(-1)!;

		return { version: latest.version, data: { latest } };
	},
	urls: ({ data: { latest } }) => [url(latest.base, latest.beta)],
});
