export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://steascree.download/',
		regex: /steascree-(\d+(?:\.\d+)+)-windows\.exe/i,
	},
	urls: ['https://steascree.download/steascree-{version}-windows.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/awthwathje/SteaScree/releases/tag/{version}',
	},
});
