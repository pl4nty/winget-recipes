export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rlucio01',
		repo: 'whisper-app',
	},
	urls: [
		'https://github.com/rlucio01/whisper-app/releases/download/v{version}/whisper_app_{version}_x64-setup.exe',
	],
});
