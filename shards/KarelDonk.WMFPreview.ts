export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kareldonk',
		repo: 'WMFPreview',
	},
	urls: [
		'https://github.com/kareldonk/WMFPreview/releases/download/{github.rawTag}/WMFPreviewSetup_v{version}.zip',
	],
});
