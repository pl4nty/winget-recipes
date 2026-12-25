export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tecwindow',
		repo: 'SoundTranscriber',
	},
	urls: [
		'https://github.com/tecwindow/SoundTranscriber/releases/download/{github.rawTag}/SoundTranscriberSetupV{version}.exe',
	],
});
