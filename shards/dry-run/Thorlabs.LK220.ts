export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.thorlabs.com/api/software_pages/check_updates?ItemID=LK220',
		regex: /(?<build>[0-9a-f]+)\/lk(?<part2>\d+)_v(?<version>\d+(?:\.\d+)+)_setup\.zip/i,
	},
	urls: [
		'https://thin01mstroc282prod.dxcloud.episerver.net/contentassets/{captures.build}/lk220_v{version}_setup.zip',
	],
});
