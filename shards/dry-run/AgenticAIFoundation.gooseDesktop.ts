export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aaif-goose',
		repo: 'goose',
	},
	urls: [
		'https://github.com/aaif-goose/goose/releases/download/v{version}/Goose-win32-x64-setup.exe',
	],
});
