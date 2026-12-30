export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://support.techsmith.com/hc/en-us/articles/42674936732685-Snagit-Windows-2026-Version-History',
		regex: /20(26\.\d+\.\d+)/i,
	},
	urls: [
		'https://download.techsmith.com/snagit/releases/{version|.|}/snagit.exe',
		'https://download.techsmith.com/snagit/releases/{version|.|}/snagit.msi',
	],
});
