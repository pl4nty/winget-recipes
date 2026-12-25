export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'monodle',
		repo: 'fontfinder',
	},
	urls: [
		'https://github.com/monodle/fontfinder/releases/download/v{version}/Font.Finder_{version}_x64-setup.exe',
	],
});
