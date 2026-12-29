export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.cyotek.com/cyotek-sitemap-creator/downloads',
		regex: /setup-cyosmc-(\d+\.\d+\.\d+-build-\d+)\.exe"/i,
	},
	version: '{version|-build-|.}',
	urls: ['https://www.cyotek.com/downloads/get/setup-cyosmc-{version}.exe'],
});
