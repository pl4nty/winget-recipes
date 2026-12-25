export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://redscientist.com/launcher/version.txt',
		regex: /^\s*(?<version>\d+(?:\.\d+)*)\s*$/i,
	},
	urls: ['https://redscientist.com/launcher/RTC_Launcher.exe'],
});
