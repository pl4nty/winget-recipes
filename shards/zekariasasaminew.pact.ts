export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zekariasasaminew',
		repo: 'pact',
	},
	urls: [
		'https://github.com/zekariasasaminew/pact/releases/download/v{version}/pact-x86_64-pc-windows-msvc.zip',
	],
});
