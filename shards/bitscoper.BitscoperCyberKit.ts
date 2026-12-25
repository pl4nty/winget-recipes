export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bitscoper',
		repo: 'bitscoper_cyberkit',
		tagRegex: /\+\d+$/,
	},
	urls: [
		'https://github.com/bitscoper/bitscoper_cyberkit/releases/download/{github.rawTag}/Windows_x64_Executable.zip',
	],
});
