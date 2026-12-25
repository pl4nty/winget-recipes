export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'http://jacquelin.potier.free.fr/CryptoStuff/history.php',
		regex: /Version (\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'http://jacquelin.potier.free.fr/exe/CryptoStuff_bin.zip',
			nestedInstallerMatches: ['CryptoStuff.exe'],
		},
		{
			url: 'http://jacquelin.potier.free.fr/exe/CryptoStuff_bin64.zip',
			nestedInstallerMatches: ['CryptoStuff64.exe'],
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'http://jacquelin.potier.free.fr/CryptoStuff/history.php',
	},
	replace: true,
});
