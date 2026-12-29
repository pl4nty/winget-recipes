// Tags are short (1.0) while the MSI and upstream PackageVersion carry the full
// version (1.0.0), so the version is read from the latest release's MSI name.
export default defineShard({
	strategy: async () => {
		const { data: release } = await Anthelion.github.rest.repos.getLatestRelease({
			owner: 'IsaqueS',
			repo: 'Aventuras-de-quintal',
		});
		const msi = release.assets.find((asset) =>
			/^Aventuras\.de\.quintal-\d+(?:\.\d+)+\.msi$/.test(asset.name),
		);
		if (!msi) throw new Error(`No MSI in ${release.tag_name}`);
		const {
			captures: { version },
		} = Anthelion.match(msi.name, /^Aventuras\.de\.quintal-(?<version>\d+(?:\.\d+)+)\.msi$/);

		return { version, data: { msi, release } };
	},
	urls: ({ data: { msi } }) => [msi.browser_download_url],
	releaseNotes: ({ data: { release } }) => ({
		source: 'github',
		owner: 'IsaqueS',
		repo: 'Aventuras-de-quintal',
		tag: release.tag_name,
		cleanup: false,
	}),
});
