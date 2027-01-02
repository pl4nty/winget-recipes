// The newest release does not always have this installer, so take the newest release that has it.
const pattern = /^beyondtranslate-(\d+(?:\.\d+)+\+\d+)-windows-setup\.exe$/i;

export default defineShard({
	strategy: async () => {
		const { data: releases } = await Anthelion.github.rest.repos.listReleases({
			owner: 'beyondtranslate',
			repo: 'beyondtranslate-ce',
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
