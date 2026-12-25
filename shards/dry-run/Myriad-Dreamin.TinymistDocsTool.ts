export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Myriad-Dreamin',
		repo: 'tinymist',
	},
	urls: [
		'https://github.com/Myriad-Dreamin/tinymist/releases/download/v{version}/tinymist-docs-tool-x86_64-pc-windows-msvc.zip',
		'https://github.com/Myriad-Dreamin/tinymist/releases/download/v{version}/tinymist-docs-tool-aarch64-pc-windows-msvc.zip',
	],
});
