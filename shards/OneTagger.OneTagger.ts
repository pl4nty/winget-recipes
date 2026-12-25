export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Marekkon5',
		repo: 'onetagger',
	},
	urls: [
		'https://github.com/Marekkon5/onetagger/releases/download/{github.rawTag}/OneTagger-windows-setup.exe',
	],
});
