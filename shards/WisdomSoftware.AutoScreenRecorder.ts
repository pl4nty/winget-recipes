export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.wisdom-soft.com/downloads/downloadfiles.htm',
		regex: /Version:?\s*(\d+(?:\.\d+)+)(?:(?!Version)[\s\S])*?href="setupautoscreenrecorder\.exe"/i,
	},
	urls: ['https://www.wisdom-soft.com/downloads/setupautoscreenrecorder.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.wisdom-soft.com/info/version_history.htm',
	},
});
