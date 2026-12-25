export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.pokertracker.com/products/PT4/download.php',
		regex: /\?file=PokerTracker4-Install-x64-v(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://www.pokertracker.com/products/PT4/download.php?file=PokerTracker4-Install-x64-v{version}.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.pokertracker.com/products/PT4/download.php',
	},
});
