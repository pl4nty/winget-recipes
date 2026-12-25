export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HiToysMaker',
		repo: 'fontplayer',
	},
	urls: [
		'https://github.com/HiToysMaker/fontplayer/releases/download/{github.rawTag}/fontplayer_{version}_x64-setup.exe',
	],
});
