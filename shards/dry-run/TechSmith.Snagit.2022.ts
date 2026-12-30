export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://support.techsmith.com/hc/en-us/articles/43410048034061-Snagit-Windows-2022-Version-History',
		regex: /20(22\.\d+\.\d+)/i,
	},
	urls: [
		{
			url: 'https://download.techsmith.com/snagit/releases/{version|.|}/snagit.exe',
			overrides: { Architecture: 'x64' },
		},
		'https://download.techsmith.com/snagit/releases/{version|.|}/snagit.msi',
	],
});
