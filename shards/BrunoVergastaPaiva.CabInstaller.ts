export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'brunopaiva15',
		repo: 'CabInstaller',
	},
	urls: [
		'https://github.com/brunopaiva15/CabInstaller/releases/download/{github.rawTag}/CabInstaller.exe',
	],
});
