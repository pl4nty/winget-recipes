export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://download.spybot.info/RegAlyzer/',
		regex: /RegAlyzer\/regalyz-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://download.spybot.info/RegAlyzer/regalyz-{version}.exe'],
});
