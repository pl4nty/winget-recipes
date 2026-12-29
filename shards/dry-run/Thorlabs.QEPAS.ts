export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.thorlabs.com/api/software_pages/check_updates?ItemID=QEPAS',
		regex: /(?<build>[0-9a-f]+)\/qepas_v(?<version>\d+(?:\.\d+)+)_setup\.exe/i,
	},
	urls: [
		'https://thin01mstroc282prod.dxcloud.episerver.net/contentassets/{captures.build}/qepas_v{version}_setup.exe',
	],
});
