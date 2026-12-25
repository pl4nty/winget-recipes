export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ivifoundation.org/Shared-Components/default.html',
		regex: /IVI Shared Components (\d+(?:\.\d+)+) [^<]*source code/i,
	},
	urls: [
		'https://www.ivifoundation.org/downloads/Shared%20Components/IviSharedComponents_{version|.|}.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.ivifoundation.org/Shared-Components/default.html',
	},
});
