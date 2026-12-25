export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'amnweb',
		repo: 'icon-extractor',
	},
	urls: [
		'https://github.com/amnweb/icon-extractor/releases/download/{github.rawTag}/icon-extractor-{version}-win64.msi',
	],
});
