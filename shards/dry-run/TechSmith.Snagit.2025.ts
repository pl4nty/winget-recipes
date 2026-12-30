export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://support.techsmith.com/hc/en-us/articles/39102293598349-Snagit-Windows-2025-Version-History',
		regex: /20(25\.\d+\.\d+)/i,
	},
	urls: [
		'https://download.techsmith.com/snagit/releases/{version|.|}/snagit.exe',
		'https://download.techsmith.com/snagit/releases/{version|.|}/snagit.msi',
	],
});
