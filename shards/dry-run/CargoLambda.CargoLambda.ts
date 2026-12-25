export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cargo-lambda',
		repo: 'cargo-lambda',
	},
	urls: [
		'https://github.com/cargo-lambda/cargo-lambda/releases/download/v{version}/cargo-lambda-v{version}.windows-x64.zip',
	],
});
