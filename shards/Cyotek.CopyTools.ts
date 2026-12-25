export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.cyotek.com/cyotek-copytools/downloads',
		regex: /setup-cyoct-(\d+\.\d+\.\d+-build-\d+)\.exe"/i,
	},
	version: '{version|-build-|.}',
	urls: ['https://www.cyotek.com/downloads/get/setup-cyoct-{version}.exe'],
});
