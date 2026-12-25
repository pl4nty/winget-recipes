export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tuna-f1sh',
		repo: 'cyme',
	},
	urls: [
		'https://github.com/tuna-f1sh/cyme/releases/download/v{version}/cyme-v{version}-x86_64-pc-windows-gnu.zip',
	],
});
