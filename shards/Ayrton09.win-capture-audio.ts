export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ayrton09',
		repo: 'win-capture-audio',
	},
	urls: [
		'https://github.com/Ayrton09/win-capture-audio/releases/download/{version}/win-capture-audio-{version}-setup.exe',
	],
});
