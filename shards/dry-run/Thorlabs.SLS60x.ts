export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.thorlabs.com/api/software_pages/check_updates?ItemID=SLS60x',
		regex: /(?<build>[0-9a-f]+)\/sls60x_v(?<version>\d+(?:\.\d+)+)_setup\.zip/i,
	},
	urls: [
		'https://thin01mstroc282prod.dxcloud.episerver.net/contentassets/{captures.build}/sls60x_v{version}_setup.zip',
	],
});
