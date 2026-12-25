export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ssswagatss',
		repo: 'kite-cli-dist',
	},
	urls: [
		'https://github.com/ssswagatss/kite-cli-dist/releases/download/v{version}/kite-cli-v{version}-win-x64.zip',
	],
});
