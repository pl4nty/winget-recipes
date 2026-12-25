export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hydralauncher',
		repo: 'hydra',
	},
	urls: [
		'https://github.com/hydralauncher/hydra/releases/download/v{version}/hydralauncher-{version}-setup.exe',
	],
});
