export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'workflowy',
		repo: 'desktop',
	},
	urls: [
		'https://github.com/workflowy/desktop/releases/download/v{version}/WorkFlowy-Installer-{version}.exe',
	],
});
