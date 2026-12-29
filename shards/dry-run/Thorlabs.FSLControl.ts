export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.thorlabs.com/api/software_pages/check_updates?ItemID=Ytterbia',
		regex: /(?<build>[0-9a-f]+)\/fslcontrol_v(?<version>\d+(?:\.\d+)+)_setup\.exe/i,
	},
	urls: [
		'https://thin01mstroc282prod.dxcloud.episerver.net/contentassets/{captures.build}/fslcontrol_v{version}_setup.exe',
	],
});
