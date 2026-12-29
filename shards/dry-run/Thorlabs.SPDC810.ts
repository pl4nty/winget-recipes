export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.thorlabs.com/api/software_pages/check_updates?ItemID=SPDC810',
		regex: /(?<build>[0-9a-f]+)\/spdc_v(?<version>\d+(?:\.\d+)+)_setup\.exe/i,
	},
	urls: [
		'https://thin01mstroc282prod.dxcloud.episerver.net/contentassets/{captures.build}/spdc_v{version}_setup.exe',
	],
});
