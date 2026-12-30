// This app has a fixed release tag, and the repo also has other releases, so take the newest release that has it.
const pattern = /^ABFZ-(\d+(?:\.\d+)+)-Setup-x64\.msi$/i;

export default defineShard({
	strategy: async () => {
		const { data: releases } = await Anthelion.github.rest.repos.listReleases({
			owner: 'avarwand',
			repo: 'ABFZ',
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
	releaseNotes: { releaseNotesUrl: 'https://github.com/avarwand/ABFZ/releases/tag/v{version}' },
});
