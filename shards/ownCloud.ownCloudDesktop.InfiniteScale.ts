export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://download.owncloud.com/desktop/ownCloud/stable/',
		regex: /href="\.\/(\d+\.\d+\.\d+\.\d+)\/"/i,
	},
	urls: [
		'https://download.owncloud.com/desktop/ownCloud/stable/{version}/win/ownCloud-{version}.x64.msi',
	],
});
