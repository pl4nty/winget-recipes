export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://foldr.com/kb/foldr-for-windows-releases',
		regex: /Version (\d+\.\d+\.\d+) \(/i,
	},
	urls: [
		'https://foldr.com/downloads/clients/win/x64/winget/{version}/FoldrSetup-x64-v{version}.msi',
		'https://foldr.com/downloads/clients/win/arm64/winget/{version}/FoldrSetup-arm64-v{version}.msi',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://foldr.com/kb/foldr-for-windows-releases',
	},
});
