export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SN7k',
		repo: 'LiteBright',
	},
	urls: [
		'https://github.com/SN7k/LiteBright/releases/download/v{version}/LiteBright-Setup-{version}.exe',
	],
});
