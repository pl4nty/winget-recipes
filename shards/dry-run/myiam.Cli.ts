export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'myiam-io',
		repo: 'homebrew-tap',
		tagRegex: /^myiam-cli-v/,
	},
	urls: [
		'https://github.com/myiam-io/homebrew-tap/releases/download/{github.rawTag}/myiam-cli-{version}-windows-x64.zip',
	],
});
