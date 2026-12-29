export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://download.xnview.com/old_versions/XnConvert/',
		regex: /XnConvert-(\d+(?:\.\d+)+)-win-x64\.exe/i,
	},
	urls: ['https://download.xnview.com/old_versions/XnConvert/XnConvert-{version}-win-x64.exe'],
});
