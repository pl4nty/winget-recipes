export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://donkey.z6.web.core.windows.net/stable/',
		regex: /href="DonkeySetup-(\d+(?:\.\d+)+)\.exe"/i,
	},
	urls: ['https://donkey.z6.web.core.windows.net/stable/DonkeySetup-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://donkey.z6.web.core.windows.net/stable/releasenotes.txt',
	},
});
