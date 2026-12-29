export default defineShard({
	strategy: 'page-match',
	version: '{version}.0.0',
	pageMatch: {
		url: 'https://www.expertgps.com/changes.asp',
		regex: /:\s*ExpertGPS\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.expertgps.com/download/SetupExpertGPS64.exe'],
});
