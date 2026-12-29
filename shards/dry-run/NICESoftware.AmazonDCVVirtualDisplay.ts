export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://www.amazondcv.com/',
		regex: /nice-dcv-virtual-display-x64-Release-(\d+)\.msi/i,
	},
	urls: [
		'https://d1uj6qtbmh3dt5.cloudfront.net/Drivers/nice-dcv-virtual-display-x64-Release-{version}.msi',
	],
});
