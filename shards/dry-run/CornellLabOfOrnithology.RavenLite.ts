export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://updates.ravensoundsoftware.com/updates/raven_lite_2_update/downloads/',
		regex: /RavenLite-(\d+(?:\.\d+)+)-windows-installer\.exe/i,
	},
	urls: [
		'https://updates.ravensoundsoftware.com/updates/raven_lite_2_update/downloads/RavenLite-{version}-windows-installer.exe',
	],
});
