export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'roximn148',
		repo: 'mollana',
	},
	urls: [
		'https://github.com/roximn148/mollana/releases/download/v{version}/Mollana-{version}-win64-setup.exe',
	],
});
