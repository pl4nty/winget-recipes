export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://optimate-downloads.s3.eu-central-1.amazonaws.com/?prefix=solidworks-plugin/',
		regex: /<Key>solidworks-plugin\/Optimate_SOLIDWORKS_Plugin_v(\d+(?:\.\d+)+)\.msi<\/Key>/i,
	},
	urls: [
		'https://optimate-downloads.s3.eu-central-1.amazonaws.com/solidworks-plugin/Optimate_SOLIDWORKS_Plugin_v{version}.msi',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://app.optimate.de/downloads',
	},
});
