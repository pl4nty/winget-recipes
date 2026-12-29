export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Fission-AI',
		repo: 'OpenSpec',
	},
	urls: [
		'https://github.com/Fission-AI/OpenSpec/releases/download/v{version}/openspec-windows-x64.zip',
		'https://github.com/Fission-AI/OpenSpec/releases/download/v{version}/openspec-windows-arm64.zip',
	],
});
