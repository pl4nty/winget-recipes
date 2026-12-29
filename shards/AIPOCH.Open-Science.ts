export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://statics.aipoch.com/open-science/app/stable/latest.yml',
	},
	urls: [
		'https://statics.aipoch.com/open-science/app/stable/releases/{version}/aipoch-open-science-{version}-win-x64-setup.exe',
	],
	releaseNotes: {
		source: 'github',
		owner: 'aipoch',
		repo: 'open-science',
		tag: 'v{version}',
	},
});
