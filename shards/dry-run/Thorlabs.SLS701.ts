export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.thorlabs.com/api/software_pages/check_updates?ItemID=SLS701',
		regex: /(?<build>[0-9a-f]+)\/sls(?<part2>\d+)_v(?<version>\d+(?:\.\d+)+)_setup\.exe/i,
	},
	urls: [
		'https://thin01mstroc282prod.dxcloud.episerver.net/contentassets/{captures.build}/sls701_v{version}_setup.exe',
	],
});
