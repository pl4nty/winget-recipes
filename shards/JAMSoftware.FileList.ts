export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.jam-software.com/filelist/changes.shtml',
		regex: /collapsed-item__ttl">Version (\d+(?:\.\d+)+)</i,
	},
	urls: [
		{
			url: 'https://downloads.jam-software.de/filelist/FileList.zip',
			overrides: {
				Architecture: 'x64',
			},
			nestedInstallerMatches: ['FileList.exe'],
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.jam-software.com/filelist/changes.shtml',
	},
});
