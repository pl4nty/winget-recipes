export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Muddyblack',
		repo: 'tidesi',
	},
	urls: [
		'https://github.com/Muddyblack/tidesi/releases/download/{github.rawTag}/tideSI-Setup-{version}.exe',
	],
});
