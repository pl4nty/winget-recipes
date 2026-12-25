export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ProjectMakerfr',
		repo: 'dash.project-maker.fr',
	},
	urls: [
		'https://github.com/ProjectMakerfr/dash.project-maker.fr/releases/download/{github.rawTag}/Dashboard-PM-Setup-{version}.exe',
	],
});
