export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vale-cli',
		repo: 'vale',
	},
	urls: [
		'https://github.com/vale-cli/vale/releases/download/v{version}/vale_{version}_Windows_64-bit.zip',
	],
});
