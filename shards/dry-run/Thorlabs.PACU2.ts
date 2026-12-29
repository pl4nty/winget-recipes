export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.thorlabs.com/api/software_pages/check_updates?ItemID=PACU2',
		regex: /(?<build>[0-9a-f]+)\/pacu2_v(?<version>\d+(?:\.\d+)+)_setup\.zip/i,
	},
	urls: [
		'https://thin01mstroc282prod.dxcloud.episerver.net/contentassets/{captures.build}/pacu2_v{version}_setup.zip',
	],
});
