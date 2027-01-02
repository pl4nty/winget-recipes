export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.cherry.de/en-us/products/software-services/cherry-utility',
		regex: /Software\/CHERRY_Utility_Software_x32-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://www.cherry.de/fileadmin/media/Corporate/Software/CHERRY_Utility_Software_x32-{version}.exe',
	],
});
