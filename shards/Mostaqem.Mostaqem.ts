export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Mostaqem',
		repo: 'mostaqem_desktop',
		tagRegex: /^\./,
	},
	urls: [
		'https://github.com/Mostaqem/mostaqem_desktop/releases/download/{github.rawTag}/mostaqem-windows-setup.exe',
	],
});
