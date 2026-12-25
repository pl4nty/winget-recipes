export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WizX20',
		repo: 'ActionsMonitor',
	},
	urls: [
		'https://github.com/WizX20/ActionsMonitor/releases/download/{github.rawTag}/ActionsMonitor.zip',
	],
});
