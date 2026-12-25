export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://truehumandesign.se/s_filelister.php',
		regex: /<b>Version:<\/b>\s*(\d+(?:\.\d+)+)<br/i,
	},
	urls: ['https://truehumandesign.se/dl.php?file=FilelisterSetup-{version}.exe'],
});
