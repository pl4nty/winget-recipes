export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.alldup.info/en/alldup/download.php',
		regex: /version-history\.php">(\d+(?:\.\d+)+)<\/a>/i,
	},
	urls: ['https://www.alldup.info/download/AllDupSetup.exe'],
});
