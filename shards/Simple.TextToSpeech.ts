export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Thefakewhitefang',
		repo: 'SimpleTTS',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/Thefakewhitefang/SimpleTTS/releases/download/{github.rawTag}/TextToSpeech.exe',
	],
});
