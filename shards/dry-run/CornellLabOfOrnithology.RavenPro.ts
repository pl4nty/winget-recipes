export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ravensoundsoftware.com/raven-pro-downloads/',
		regex:
			/updates\/(?<folder>raven_pro_[\d.]+_update)\/downloads\/RavenPro-(?<version>\d+(?:\.\d+)+)-windows-installer\.exe/,
	},
	urls: [
		'https://updates.ravensoundsoftware.com/updates/{captures.folder}/downloads/RavenPro-{version}-windows-installer.exe',
	],
});
