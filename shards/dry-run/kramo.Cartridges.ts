export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kra-mo',
		repo: 'cartridges',
	},
	urls: [
		'https://github.com/kra-mo/cartridges/releases/download/v{version}/Cartridges.Windows.exe',
	],
});
