export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'VOICEVOX',
		repo: 'voicevox',
	},
	urls: [
		'https://github.com/VOICEVOX/voicevox/releases/download/{version}/voicevox-windows-directml-{version}.zip',
	],
});
