export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.thorlabs.com/api/software_pages/check_updates?ItemID=PCD1K',
		regex: /(?<build>[0-9a-f]+)\/pcd1k_v(?<version>\d+(?:\.\d+)+)\.0_setup\.zip/i,
	},
	urls: [
		'https://thin01mstroc282prod.dxcloud.episerver.net/contentassets/{captures.build}/pcd1k_v{version}.0_setup.zip',
	],
});
