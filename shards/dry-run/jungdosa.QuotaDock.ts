export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jungdosa',
		repo: 'QuotaDock',
	},
	urls: [
		'https://github.com/jungdosa/QuotaDock/releases/download/v{version}/QuotaDock-{version}-win-x64-Setup.exe',
	],
});
