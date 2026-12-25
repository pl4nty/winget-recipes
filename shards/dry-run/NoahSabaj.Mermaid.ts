export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'noahsabaj',
		repo: 'mermaid-cli',
	},
	urls: [
		'https://github.com/noahsabaj/mermaid-cli/releases/download/v{version}/mermaid-windows-x86_64.zip',
	],
});
