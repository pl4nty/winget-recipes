export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'axodotdev',
		repo: 'cargo-dist',
	},
	urls: [
		'https://github.com/axodotdev/cargo-dist/releases/download/v{version}/cargo-dist-x86_64-pc-windows-msvc.zip',
	],
});
