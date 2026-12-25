export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'badboy',
		repo: 'mdbook-mermaid',
	},
	urls: [
		'https://github.com/badboy/mdbook-mermaid/releases/download/v{version}/mdbook-mermaid-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
