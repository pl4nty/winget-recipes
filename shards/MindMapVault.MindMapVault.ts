export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://mindmapvault.com/download/',
		regex:
			/downloads\.mindmapvault\.com\/windows\/(?<version>\d+(?:\.\d+)+)\/MindMapVault_\d+(?:\.\d+)+_x64-setup\.exe/i,
	},
	urls: [
		'https://downloads.mindmapvault.com/windows/{version}/MindMapVault_{version}_x64-setup.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://mindmapvault.com/changelog/',
	},
});
