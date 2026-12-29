export default defineShard({
	strategy: 'page-match',
	version: '{version}.0.0',
	pageMatch: {
		url: 'https://www.vesic.org/blog/upload/',
		regex: /EngSerUS-VesicOrg-Win7-winget-(\d+(?:\.\d+)+)\.zip/i,
	},
	urls: ['https://www.vesic.org/blog/upload/EngSerUS-VesicOrg-Win7-winget-{version}.zip'],
});
