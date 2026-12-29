export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tomcoolpxl',
		repo: 'cash',
	},
	urls: [
		'https://github.com/tomcoolpxl/cash/releases/download/v{version}/cash-v{version}-setup.exe',
	],
});
