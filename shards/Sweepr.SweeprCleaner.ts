export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sweeprcleaner.com/state-of-windows-storage',
		regex: /\s*Cleaner\s*v(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://sweeprcleaner.com/SWEEPRCleaner.exe',
		'https://sweeprcleaner.com/Sweepr_Setup.msi',
	],
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://sweeprcleaner.com/state-of-windows-storage',
	},
});
