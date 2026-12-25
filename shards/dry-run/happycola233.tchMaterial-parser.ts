export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'happycola233',
		repo: 'tchMaterial-parser',
	},
	urls: [
		'https://github.com/happycola233/tchMaterial-parser/releases/download/v{version}/tchMaterial-parser-windows-x64.exe',
		'https://github.com/happycola233/tchMaterial-parser/releases/download/v{version}/tchMaterial-parser-windows-arm64.exe',
	],
});
