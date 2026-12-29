export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://productstore.clarity.dexcom.com/',
		regex: /win\/dexcom-uploader-(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: ['https://productstore.clarity.dexcom.com/agent/win/dexcom-uploader-{version}.msi'],
});
