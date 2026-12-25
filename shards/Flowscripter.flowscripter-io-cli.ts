export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'flowscripter',
		repo: 'flowscripter-io-cli',
	},
	urls: [
		'https://github.com/flowscripter/flowscripter-io-cli/releases/download/{github.rawTag}/flowscripter-io-cli_Windows_arm64.zip',
		'https://github.com/flowscripter/flowscripter-io-cli/releases/download/{github.rawTag}/flowscripter-io-cli_Windows_x64.zip',
	],
});
