// Nightly tags look like 20261002-v1.78.2-NB-(3725) (older ones 2023.03.03-v1.77.3-nb), packaged as 1.78.2.3725.
// Recent nightlies ship only portable zips, so take the newest nightly that still has an installer msi.
const owner = 'mRemoteNG';
const repo = 'mRemoteNG';

export default defineShard({
	strategy: async () => {
		const releases = await Anthelion.github.paginate(Anthelion.github.rest.repos.listReleases, {
			owner,
			repo,
			per_page: 100,
		});
		const release = releases.find(
			(release) =>
				!release.draft &&
				/-nb\b/i.test(release.tag_name) &&
				release.assets.some((asset) => /installer.*\.msi$/i.test(asset.name)),
		);
		if (!release) throw new Error('No mRemoteNG nightly with an installer msi');
		const installers = release.assets.filter((asset) => /installer.*\.msi$/i.test(asset.name));

		const base = Anthelion.match(release.tag_name, /v(\d+\.\d+\.\d+)/).groups[0];
		const build =
			/\((\d+)\)/.exec(release.tag_name)?.[1] ??
			Anthelion.match(
				installers[0]!.name,
				/nb[-.]?(\d+)/i,
				`No build number in ${installers[0]!.name}`,
			).groups[0];

		return { version: `${base}.${build}`, data: { installers, release } };
	},
	urls: ({ data: { installers } }) => installers.map((asset) => asset.browser_download_url),
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner,
		repo,
		tag: release.tag_name,
	}),
});
