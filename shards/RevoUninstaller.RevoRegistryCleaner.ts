export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.revouninstaller.com/revo-registry-cleaner-free-version-history/',
		regex: /<article class="version">[\s\S]*?Version (?<version>\d+(?:\.\d+)+)\s*<\/span>/i,
	},
	urls: ['https://revoregcleaner.b-cdn.net/rrc{version|.|}/RevoRegCleanerFreeSetup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.revouninstaller.com/revo-registry-cleaner-free-version-history/',
	},
});
