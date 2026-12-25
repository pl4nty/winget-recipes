export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Eugeny',
		repo: 'tabby',
	},
	urls: [
		'https://github.com/Eugeny/tabby/releases/download/v{version}/tabby-{version}-setup-x64.exe',
		'https://github.com/Eugeny/tabby/releases/download/v{version}/tabby-{version}-setup-arm64.exe',
	],
});
