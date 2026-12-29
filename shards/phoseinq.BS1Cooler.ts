export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'phoseinq',
		repo: 'flydigi-bs1-controller',
	},
	urls: [
		'https://github.com/phoseinq/flydigi-bs1-controller/releases/download/v{version}/BS1Cooler-Setup-{version}.exe',
	],
});
