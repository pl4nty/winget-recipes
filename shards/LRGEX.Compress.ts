export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LRGEX',
		repo: 'Compress',
	},
	urls: [
		'https://github.com/LRGEX/Compress/releases/download/{github.rawTag}/LRGEX-Compress-v{version}-setup.exe',
	],
});
