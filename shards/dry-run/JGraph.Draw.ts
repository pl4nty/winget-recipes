export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jgraph',
		repo: 'drawio-desktop',
	},
	urls: [
		'https://github.com/jgraph/drawio-desktop/releases/download/v{version}/draw.io-{version}-windows-installer.exe',
		'https://github.com/jgraph/drawio-desktop/releases/download/v{version}/draw.io-{version}.msi',
		'https://github.com/jgraph/drawio-desktop/releases/download/v{version}/draw.io-arm64-{version}-windows-arm64-installer.exe',
	],
});
