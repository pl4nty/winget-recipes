export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://quadspinner.com/Download',
		regex: /get\.gaea\.app\/Release\/Gaea-(?<version>\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://get.gaea.app/Release/Gaea-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://quadspinner.com/Download#changelog',
	},
});
