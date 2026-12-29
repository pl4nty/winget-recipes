export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.thorlabs.com/api/software_pages/check_updates?ItemID=S4FC',
		regex: /(?<build>[0-9a-f]+)\/s4fc_v(?<version>\d+(?:\.\d+)+)_setup\.zip/i,
	},
	urls: [
		'https://thin01mstroc282prod.dxcloud.episerver.net/contentassets/{captures.build}/s4fc_v{version}_setup.zip',
	],
});
