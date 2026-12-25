// Upstream keeps the leading "v" in PackageVersion (v1.0.34), which Anthelion
// strips from detected versions.
export default defineShard({
	strategy: async () => {
		const response = await fetch('https://github.com/ratspeak/Ratspeak/releases/latest', {
			method: 'HEAD',
			redirect: 'manual',
		});
		const location = response.headers.get('location') ?? '';
		const {
			captures: { tag },
		} = Anthelion.match(
			location,
			/\/releases\/tag\/(?<tag>v\d+(?:\.\d+)+)$/,
			'No stable Ratspeak release found',
		);

		return { version: tag, data: { tag } };
	},
	version: ({ data: { tag } }) => tag,
	urls: ({ data: { tag } }) => [
		`https://github.com/ratspeak/Ratspeak/releases/download/${tag}/Ratspeak-${tag}-windows-x64.msi`,
		`https://github.com/ratspeak/Ratspeak/releases/download/${tag}/Ratspeak-${tag}-windows-x64-setup.exe`,
	],
	releaseNotes: ({ data: { tag } }) => ({
		source: 'github',
		owner: 'ratspeak',
		repo: 'Ratspeak',
		tag,
		cleanup: false,
	}),
});
