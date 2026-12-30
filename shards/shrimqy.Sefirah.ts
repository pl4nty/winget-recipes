// The newest release does not always have this installer, so take the newest release that has it.
const pattern = /^sefirah-(\d+(?:\.\d+)+)\.\d+-win-x86-x64-arm64\.Msixbundle$/i;

export default defineShard({
	strategy: async () => {
		const { data: releases } = await Anthelion.github.rest.repos.listReleases({
			owner: 'shrimqy',
			repo: 'Sefirah',
			per_page: 100,
		});
		for (const { draft, assets } of releases) {
			const installers = assets.filter(({ name }) => pattern.test(name));
			if (draft || !installers.length) continue;

			const {
				groups: [version],
			} = Anthelion.match(installers[0]!.name, pattern);
			return { version, data: { urls: installers.map((asset) => asset.browser_download_url) } };
		}
		throw new Error('No release has a matching installer');
	},
	urls: ({ data: { urls } }) => urls,
});
