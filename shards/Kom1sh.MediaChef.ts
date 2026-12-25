export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Kom1sh',
		repo: 'mediachef',
	},
	urls: [
		'https://github.com/Kom1sh/mediachef/releases/download/{github.rawTag}/MediaChef_{version}_x64-setup.exe',
	],
});
