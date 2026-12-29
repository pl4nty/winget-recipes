// Upstream keeps the leading "v" in PackageVersion (v0.1.0), which Anthelion strips
// from detected versions, so the release tag is used as is.
export default defineShard({
	strategy: async () => {
		const { rawTag } = await Anthelion.getLatestReleaseFromRedirect({
			owner: 'IDisposable',
			repo: 'sdio-go',
		});
		const {
			captures: { tag },
		} = Anthelion.match(rawTag, /^(?<tag>v\d+(?:\.\d+)+)$/, 'No stable SDIGo release found');

		return { version: tag, data: { tag } };
	},
	version: ({ data: { tag } }) => tag,
	urls: ({ data: { tag } }) => [
		`https://github.com/IDisposable/sdio-go/releases/download/${tag}/sdigo.exe`,
	],
	releaseNotes: ({ data: { tag } }) => ({
		source: 'github',
		owner: 'IDisposable',
		repo: 'sdio-go',
		tag,
		cleanup: false,
	}),
});
