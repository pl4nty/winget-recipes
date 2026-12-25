export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nextmv-io',
		repo: 'nextmv-py',
		tagRegex: /^nextmv-v(?=\d+\.\d+\.\d+$)/,
	},
	urls: [
		'https://github.com/nextmv-io/nextmv-py/releases/download/{github.rawTag}/nextmv-windows-x64.zip',
	],
});
