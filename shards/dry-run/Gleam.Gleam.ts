export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gleam-lang',
		repo: 'gleam',
	},
	urls: [
		'https://github.com/gleam-lang/gleam/releases/download/v{version}/gleam-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
