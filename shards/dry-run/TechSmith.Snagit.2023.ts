export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://support.techsmith.com/hc/en-us/articles/39102261751949-Snagit-Windows-2023-Version-History',
		regex: /20(23\.\d+\.\d+)/i,
	},
	urls: [
		{
			url: 'https://download.techsmith.com/snagit/releases/{version|.|}/snagit.exe',
			overrides: { Architecture: 'x64' },
		},
		'https://download.techsmith.com/snagit/releases/{version|.|}/snagit.msi',
	],
});
