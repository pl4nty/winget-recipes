export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://support.techsmith.com/hc/en-us/articles/43410801744525-Snagit-Windows-2020-Version-History',
		regex: /20(20\.\d+\.\d+)/i,
	},
	urls: [
		{
			url: 'https://download.techsmith.com/snagit/releases/{version|.|}/snagit.exe',
			overrides: { Architecture: 'x64' },
		},
		'https://download.techsmith.com/snagit/releases/{version|.|}/snagit.msi',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://download.techsmith.com/update/snagit/enu/20_updatemessage.html',
	},
});
