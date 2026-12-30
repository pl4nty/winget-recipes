// version.json lists every release of each product; the packages follow one yearly line each.
export const thunderhead = (product: 'Pathfinder' | 'PyroSim' | 'Ventus', year: number) =>
	defineShard({
		strategy: async () => {
			const feed = await Anthelion.ky('https://www.thunderheadeng.net/version.json').json<
				Record<string, { revision: string; address: string }[]>
			>();
			const newest = feed[product.toLowerCase()]!
				.filter(({ revision }) => revision.startsWith(`${year}.`))
				.sort((a, b) => Anthelion.compareVersions(b.revision, a.revision))[0];
			if (!newest) throw new Error(`No ${product} ${year} in version.json`);

			return { version: newest.revision.slice(2), data: { address: newest.address } };
		},
		urls: [`https://www.thunderheadeng.net/releases/${product}-20{version|.|-}-x64-en.msi`],
		releaseNotes: ({ data: { address } }) => ({ releaseNotesUrl: address }),
	});
