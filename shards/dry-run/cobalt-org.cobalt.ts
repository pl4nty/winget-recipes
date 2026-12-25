export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cobalt-org',
		repo: 'cobalt.rs',
	},
	urls: [
		'https://github.com/cobalt-org/cobalt.rs/releases/download/v{version}/cobalt-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
