export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://support.goodaccess.com/product-changelog/windows',
		regex: /><h\d+\s*id="id-(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://goodaccess-updater.b-cdn.net/production/app/Windows/{version}/build_2/GoodAccessSetup_{version}.2.msi',
	],
});
