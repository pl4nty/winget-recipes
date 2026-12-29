export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.thorlabs.com/api/software_pages/check_updates?ItemID=TC200',
		regex: /(?<build>[0-9a-f]+)\/tc(?<part2>\d+)_setup_(?<version>\d+(?:\.\d+)+)\.zip/i,
	},
	urls: [
		'https://thin01mstroc282prod.dxcloud.episerver.net/contentassets/{captures.build}/tc200_setup_{version}.zip',
	],
});
