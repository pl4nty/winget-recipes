export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://jamsql.com/docs/changelog/',
		regex: /read">Learn\s*more\s*&rarr;<\/a><\/li><\/ul><h\d+\s*id="(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://downloads.jamsql.com/downloads/JamSQLStudio-{version}-win-x64.exe'],
	releaseNotes: { releaseNotesUrl: 'https://jamsql.com/docs/changelog/' },
});
