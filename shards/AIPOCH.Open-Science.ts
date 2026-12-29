export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://statics.aipoch.com/open-science/app/stable/releases/1.4.8/latest.yml',
	},
	urls: [
		'https://statics.aipoch.com/open-science/app/stable/releases/{version}/aipoch-open-science-{version}-win-x64-setup.exe',
	],
});
