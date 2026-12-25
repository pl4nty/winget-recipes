export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://chronoplexsoftware.com/myfamilytree/updates/versionhistory.htm',
		regex: /<h4>Version (\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://chronoplexsoftware.com/myfamilytree/downloads/myfamilytree{version}arm64.msi',
		'https://chronoplexsoftware.com/myfamilytree/downloads/myfamilytree{version}x64.msi',
		'https://chronoplexsoftware.com/myfamilytree/downloads/myfamilytree{version}x86.msi',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://chronoplexsoftware.com/myfamilytree/updates/versionhistory.htm',
	},
});
