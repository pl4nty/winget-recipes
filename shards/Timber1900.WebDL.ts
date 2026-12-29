// Upstream keeps the leading "v" in PackageVersion (v11.3.1), which Anthelion strips
// from detected versions, so the latest release tag is read from GitHub's redirect as is.
export default defineShard({
	strategy: async () => {
		const response = await fetch('https://github.com/Timber1900/WebDL/releases/latest', {
			method: 'HEAD',
			redirect: 'manual',
		});
		const location = response.headers.get('location') ?? '';
		const {
			captures: { tag },
		} = Anthelion.match(
			location,
			/\/releases\/tag\/(?<tag>v\d+(?:\.\d+)+)$/,
			'No stable WebDL release found',
		);

		return { version: tag, data: { tag } };
	},
	version: ({ data: { tag } }) => tag,
	urls: ({ data: { tag } }) => [
		{
			url: `https://github.com/Timber1900/WebDL/releases/download/${tag}/WebDL.exe`,
			overrides: { Architecture: 'x64' },
		},
	],
	releaseNotes: ({ data: { tag } }) => ({
		source: 'github',
		owner: 'Timber1900',
		repo: 'WebDL',
		tag,
		cleanup: false,
	}),
});
