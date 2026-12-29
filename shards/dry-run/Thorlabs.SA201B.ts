export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.thorlabs.com/api/software_pages/check_updates?ItemID=SA201B',
		regex: /(?<build>[0-9a-f]+)\/v(?<version>\d+(?:\.\d+)+)\.0\.zip/i,
	},
	urls: [
		'https://thin01mstroc282prod.dxcloud.episerver.net/contentassets/{captures.build}/v{version}.0.zip',
	],
});
