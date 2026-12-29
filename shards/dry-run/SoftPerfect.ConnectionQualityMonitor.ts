export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softperfect.com/products/changelog.php?product_id=20',
		regex: /:nowrap;">(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.softperfect.com/download/files/connection_quality_monitor_setup.exe'],
});
