export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jupyterlab',
		repo: 'jupyterlab-desktop',
	},
	urls: [
		'https://github.com/jupyterlab/jupyterlab-desktop/releases/download/{github.rawTag}/JupyterLab-Setup-Windows-x64.exe',
	],
});
