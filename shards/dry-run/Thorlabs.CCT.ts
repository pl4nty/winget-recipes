export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.thorlabs.com/api/software_pages/check_updates?ItemID=CCT',
		regex: /(?<build>[0-9a-f]+)\/thorspectra_cct_setup_(?<version>\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://media.thorlabs.com/contentassets/{captures.build}/thorspectra_cct_setup_{version}.exe',
	],
});
