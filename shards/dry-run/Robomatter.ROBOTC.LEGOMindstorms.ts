export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.robotvirtualworlds.com/',
		regex:
			/href="(?<path>files\/free-trial\/ROBOTCforLEGOMindstorms_(?<version>\d+)Release[^"]*\.exe)"/i,
	},
	version: {
		source: 'product',
	},
	urls: ['https://www.robotvirtualworlds.com/{captures.path| |%20}'],
});
