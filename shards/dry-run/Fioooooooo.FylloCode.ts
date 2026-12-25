export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Fioooooooo',
		repo: 'FylloCode',
	},
	urls: [
		'https://github.com/Fioooooooo/FylloCode/releases/download/v{version}/FylloCode-{version}-win-x64-setup.exe',
	],
});
