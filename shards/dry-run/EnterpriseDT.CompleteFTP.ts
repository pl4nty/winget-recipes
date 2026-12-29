export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://enterprisedt.com/products/completeftp/doc/guide/html/history.html',
		regex: /">Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://enterprisedt.com/scripts/getInstaller.php?type=trial'],
});
