export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ech2corrosionrrd',
		repo: 'w3ir-browser',
	},
	urls: [
		'https://github.com/ech2corrosionrrd/w3ir-browser/releases/download/v{version}/W3IR-Browser-Setup-{version}.exe',
	],
});
