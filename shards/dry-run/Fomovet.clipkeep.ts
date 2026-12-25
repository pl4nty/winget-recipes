export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Fomovet',
		repo: 'clipkeep',
	},
	urls: [
		'https://github.com/Fomovet/clipkeep/releases/download/v{version}/clipkeep_{version}_x64-setup.exe',
	],
});
