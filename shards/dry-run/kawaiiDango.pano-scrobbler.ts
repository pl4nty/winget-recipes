// Releases are tagged with the version code (447), while PackageVersion is the
// version name (4.47): the first digit is the major version.
export default defineShard({
	strategy: async () => {
		const { rawTag } = await Anthelion.getLatestReleaseFromRedirect({
			owner: 'kawaiiDango',
			repo: 'pano-scrobbler',
		});
		const {
			groups: [major, minor],
		} = Anthelion.match(rawTag, /^(\d)(\d+)$/, 'Unexpected pano-scrobbler release tag');

		return { version: `${major}.${minor}`, data: { rawTag } };
	},
	urls: ({ data: { rawTag } }) => [
		`https://github.com/kawaiiDango/pano-scrobbler/releases/download/${rawTag}/pano-scrobbler-windows-x64.exe`,
	],
	releaseNotes: ({ data: { rawTag } }) => ({
		source: 'github',
		owner: 'kawaiiDango',
		repo: 'pano-scrobbler',
		tag: rawTag,
		cleanup: false,
	}),
});
