export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://mboxviewerpro.com/changelog/rss.xml',
		regex: /><\/item><item><title>v(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://download.mboxviewerpro.com/windows/MboxViewerPro_{version}.0_x64_arm64.msixbundle',
	],
	releaseNotes: { releaseNotesUrl: 'https://mboxviewerpro.com/es/novedades/' },
});
