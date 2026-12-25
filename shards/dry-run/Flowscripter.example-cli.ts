export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'flowscripter',
		repo: 'example-cli',
	},
	urls: [
		'https://github.com/flowscripter/example-cli/releases/download/v{version}/example-cli_Windows_x64.zip',
		'https://github.com/flowscripter/example-cli/releases/download/v{version}/example-cli_Windows_arm64.zip',
	],
});
