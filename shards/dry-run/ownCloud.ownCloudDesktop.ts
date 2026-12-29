export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://owncloud.com/desktop-app/',
		regex: /ownCloud-(\d+(?:\.\d+)+)\.x64\.msi/i,
	},
	urls: [
		'https://download.owncloud.com/desktop/ownCloud/stable/{version}/win/ownCloud-{version}.x64.msi',
	],
});
