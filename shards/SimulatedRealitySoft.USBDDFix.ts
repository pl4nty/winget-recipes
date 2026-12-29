export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SimulatedRealitySoft',
		repo: 'USBDDFixer',
	},
	urls: [
		'https://github.com/SimulatedRealitySoft/USBDDFixer/releases/download/v{version}/USBDDFix.exe',
	],
});
