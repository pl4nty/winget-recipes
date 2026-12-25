export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'marktext',
		repo: 'marktext',
	},
	urls: [
		'https://github.com/marktext/marktext/releases/download/v{version}/marktext-win-x64-{version}-setup.exe',
		'https://github.com/marktext/marktext/releases/download/v{version}/marktext-win-arm64-{version}-setup.exe',
	],
});
