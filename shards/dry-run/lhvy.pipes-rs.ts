export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lhvy',
		repo: 'pipes-rs',
	},
	urls: [
		'https://github.com/lhvy/pipes-rs/releases/download/v{version}/pipes-rs-windows-x86_64.zip',
	],
});
