export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.thorlabs.com/api/software_pages/check_updates?ItemID=LCC25',
		regex: /(?<build>[0-9a-f]+)\/lcc25_v(?<version>\d+(?:\.\d+)+)_setup\.zip/i,
	},
	urls: [
		'https://thin01mstroc282prod.dxcloud.episerver.net/contentassets/{captures.build}/lcc25_v{version}_setup.zip',
	],
});
