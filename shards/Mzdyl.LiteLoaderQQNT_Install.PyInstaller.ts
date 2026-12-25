export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Mzdyl',
		repo: 'LiteLoaderQQNT_Install',
	},
	urls: [
		'https://github.com/Mzdyl/LiteLoaderQQNT_Install/releases/download/{github.rawTag}/install_windows.exe',
	],
});
