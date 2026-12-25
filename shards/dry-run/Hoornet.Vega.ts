export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hoornet',
		repo: 'vega',
	},
	urls: [
		'https://github.com/hoornet/vega/releases/download/v{version}/Vega_{version}_x64-setup.exe',
	],
});
