export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://updates.ravensoundsoftware.com/updates/raven_exhibit_2_update/downloads/',
		regex: /ContentEditor-(\d+(?:\.\d+)+)-windows-installer\.exe/i,
	},
	urls: [
		'https://updates.ravensoundsoftware.com/updates/raven_exhibit_2_update/downloads/ContentEditor-{version}-windows-installer.exe',
	],
});
