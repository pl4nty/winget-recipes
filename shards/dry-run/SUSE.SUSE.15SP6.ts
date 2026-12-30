// The releases of the other SUSE versions are in the same repo, so take the newest release that has it.
const pattern = /^SUSE-Linux-Enterprise-15-SP6-15\.6-WSL\.x86_64-(\d+(?:\.\d+)+)-Build[\d.]+\.appx$/i;

export default defineShard({
	strategy: async () => {
		const { data: releases } = await Anthelion.github.rest.repos.listReleases({
			owner: 'SUSE',
			repo: 'WSL-instarball',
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
