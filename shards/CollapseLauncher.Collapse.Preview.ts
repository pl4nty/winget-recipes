export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CollapseLauncher',
		repo: 'Collapse',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^CL-v(?=.*-pre$)/,
	},
	urls: [
		'https://github.com/CollapseLauncher/Collapse/releases/download/{github.rawTag}/CollapseLauncher-preview-Setup.exe',
	],
});
