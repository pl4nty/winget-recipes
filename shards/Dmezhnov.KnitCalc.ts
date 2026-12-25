export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'dmezhnov',
		repo: 'knitcalc',
	},
	urls: [
		'https://github.com/dmezhnov/knitcalc/releases/download/{github.rawTag}/knitcalc-setup-x64-{version}.exe',
	],
});
