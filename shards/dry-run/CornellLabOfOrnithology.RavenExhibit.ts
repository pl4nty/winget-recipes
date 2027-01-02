export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://updates.ravensoundsoftware.com/updates/raven_exhibit_2_update/downloads/',
		regex: /RavenExhibit-(\d+(?:\.\d+)+)-windows-installer\.exe/i,
	},
	urls: [
		'https://updates.ravensoundsoftware.com/updates/raven_exhibit_2_update/downloads/RavenExhibit-{version}-windows-installer.exe',
	],
});
