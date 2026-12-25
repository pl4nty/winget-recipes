export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Octonove',
		repo: 'capturapro',
	},
	urls: [
		'https://github.com/Octonove/capturapro/releases/download/v{version}/CapturaPro-Setup.exe',
	],
});
