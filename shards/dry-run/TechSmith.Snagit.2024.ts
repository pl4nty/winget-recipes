export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://support.techsmith.com/hc/en-us/articles/39102250364429-Snagit-Windows-2024-Version-History',
		regex: /20(24\.\d+\.\d+)/i,
	},
	urls: [
		{
			url: 'https://download.techsmith.com/snagit/releases/{version|.|}/snagit.exe',
			overrides: { Architecture: 'x64' },
		},
		'https://download.techsmith.com/snagit/releases/{version|.|}/snagit.msi',
	],
});
