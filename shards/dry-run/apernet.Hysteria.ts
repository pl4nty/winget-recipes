export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HyNetworks',
		repo: 'hysteria',
		tagRegex: /^app(?:\/|%2F)v/,
	},
	urls: [
		'https://github.com/HyNetworks/hysteria/releases/download/{github.rawTag}/hysteria-windows-386.exe',
		'https://github.com/HyNetworks/hysteria/releases/download/{github.rawTag}/hysteria-windows-amd64.exe',
		'https://github.com/HyNetworks/hysteria/releases/download/{github.rawTag}/hysteria-windows-arm64.exe',
	],
});
