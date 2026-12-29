// Recly publishes every build as a GitHub prerelease tagged v<app>-build.<n>, and
// the attached MSI carries the installer version (Recly-<version>.msi) that WinGet uses.
const MSI = /\/Recly-(?<version>\d+(?:\.\d+)+)\.msi$/i;

export default defineShard({
	strategy: async () => {
		const release = await Anthelion.getLatestRelease({
			owner: 'rokrokss',
			repo: 'recly',
			kind: 'all',
			sortByVersion: true,
			tagRegex: /-build\.\d+$/,
			assetRegex: /^Recly-\d+(?:\.\d+)+\.msi$/i,
		});
		const url = release.urls().find((url) => MSI.test(url));
		const {
			captures: { version },
		} = Anthelion.match(url, MSI);

		return { version, data: { url } };
	},
	urls: ({ data: { url } }) => [url],
});
