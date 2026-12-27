export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.oo-software.com/en/download',
		regex:
			/\/download\/current\/oodiskcommander"[^>]*>[^<]*<\/a><\/span><span class="downloads__build"[^>]*>Version (\d+(?:\.\d+)+)</i,
	},
	urls: [
		'https://package.oo-software.com/winget/diskcommander/{version}/oodiskcommander_{version}_premium_x64.msi',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.oo-software.com/en/oodiskcommander/changelog',
	},
});
