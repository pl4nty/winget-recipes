export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://installbuilder.com/changelog',
		regex: /<h4>Version (\d+\.\d+\.\d+)/i,
	},
	urls: [
		'https://releases.installbuilder.com/installbuilder/installbuilder-qt-enterprise-{version}-windows-installer.exe',
		'https://releases.installbuilder.com/installbuilder/installbuilder-qt-enterprise-{version}-windows-x64-installer.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://installbuilder.com/changelog',
	},
});
