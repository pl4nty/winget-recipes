import { exists, latestStable } from '../scripts/shards-lib/matchmycolor';

// The vendor publishes no listing or feed for Colibri betas. They sit on the same
// CDN as the stable builds, as Colibri_<next>-beta.<n>.exe (older betas are
// removed), so this probes the next patch, the patch after it and the next minor
// for beta builds. Upstream versions the beta as <next>.<n>.
const url = (base: string, beta: number) =>
	`https://cdn.matchmycolor.com/colibri/${base}/Colibri_${base}-beta.${beta}.exe`;
const maxBeta = 150;

export default defineShard({
	strategy: async () => {
		const stable = await latestStable('Colibri');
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
