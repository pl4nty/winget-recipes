// The repo also has a rolling nightly release, so take the newest release that has it.
const pattern = /^msys2-(?:arm64|x86_64)-(\d{8})\.exe$/;

export default defineShard({
	strategy: async () => {
		const { data: releases } = await Anthelion.github.rest.repos.listReleases({
			owner: 'msys2',
			repo: 'msys2-installer',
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
