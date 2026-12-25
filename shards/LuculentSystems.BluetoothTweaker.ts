export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.bluetoothgoodies.com/tweaker/download/',
		regex: /\/tweaker\/files\/BtTweakerSetup-(?<version>\d+\.\d+\.\d+)\.(?<build>\d+)\.msi/i,
	},
	urls: [
		'https://www.bluetoothgoodies.com/tweaker/files/BtTweakerSetup-{version}.{captures.build}.msi',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.bluetoothgoodies.com/tweaker/version-history/',
	},
});
