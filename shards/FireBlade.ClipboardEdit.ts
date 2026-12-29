// Upstream keeps the leading "v" in PackageVersion (v1.0), which Anthelion strips
// from detected versions, so the latest release tag is read from GitHub's redirect as is.
export default defineShard({
	strategy: async () => {
		const response = await fetch('https://github.com/FireBlade211/ClipboardEdit/releases/latest', {
			method: 'HEAD',
			redirect: 'manual',
		});
		const location = response.headers.get('location') ?? '';
		const {
			captures: { tag },
		} = Anthelion.match(
			location,
			/\/releases\/tag\/(?<tag>v\d+(?:\.\d+)+)$/,
			'No stable ClipboardEdit release found',
		);

		return { version: tag, data: { tag } };
	},
	version: ({ data: { tag } }) => tag,
	urls: ({ data: { tag } }) => [
		`https://github.com/FireBlade211/ClipboardEdit/releases/download/${tag}/ClipboardEdit.zip`,
	],
	releaseNotes: ({ data: { tag } }) => ({
		source: 'github',
		owner: 'FireBlade211',
		repo: 'ClipboardEdit',
		tag,
		cleanup: false,
	}),
});
