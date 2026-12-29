export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.thorlabs.com/software_pages/check_updates.cfm?ItemID=CHROLIS',
		regex: /(?<build>[0-9a-f]+)\/chrolis_application\.(?<version>\d+(?:\.\d+)+)\.zip/i,
	},
	urls: [
		'https://thin01mstroc282prod.dxcloud.episerver.net/contentassets/{captures.build}/chrolis_application.{version}.zip',
	],
});
