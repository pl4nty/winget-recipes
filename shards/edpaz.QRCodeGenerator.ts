export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'edjepaz',
		repo: 'qr-code-generator',
	},
	urls: [
		'https://github.com/edjepaz/qr-code-generator/releases/download/{github.rawTag}/qr-code-generator.exe',
	],
});
