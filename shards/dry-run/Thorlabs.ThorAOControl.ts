export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.thorlabs.com/api/software_pages/check_updates?ItemID=AOKit',
		regex: /(?<build>[0-9a-f]+)\/thoraokitv(?<version>\d+(?:\.\d+)+)\.zip/i,
	},
	urls: [
		'https://thin01mstroc282prod.dxcloud.episerver.net/contentassets/{captures.build}/thoraokitv{version}.zip',
	],
});
