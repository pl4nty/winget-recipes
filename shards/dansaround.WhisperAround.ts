export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dansaround',
		repo: 'whisperaround',
	},
	urls: [
		'https://github.com/dansaround/whisperaround/releases/download/v{version}/WhisperAround_{version}_x64-setup.exe',
	],
});
