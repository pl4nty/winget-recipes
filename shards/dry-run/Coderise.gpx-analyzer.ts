export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jchable',
		repo: 'gpx-utility-analyzer',
	},
	urls: [
		'https://github.com/jchable/gpx-utility-analyzer/releases/download/v{version}/gpx-analyzer-setup-{version}-win-x64.exe',
	],
});
