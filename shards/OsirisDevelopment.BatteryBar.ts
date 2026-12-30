export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://batterybarpro.com/',
		regex: /BatteryBarSetup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://batterybarpro.com/downloads/BatteryBarSetup-{version}.exe'],
});
