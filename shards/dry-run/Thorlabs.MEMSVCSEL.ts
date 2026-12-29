export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.thorlabs.com/api/software_pages/check_updates?ItemID=MEMSVCSEL',
		regex: /(?<build>[0-9a-f]+)\/mems_vcsel_swept_source_utility_v(?<version>\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://thin01mstroc282prod.dxcloud.episerver.net/contentassets/{captures.build}/mems_vcsel_swept_source_utility_v{version}.exe',
	],
});
