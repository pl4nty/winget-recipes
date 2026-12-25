export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AdguardTeam',
		repo: 'dnsproxy',
	},
	urls: [
		'https://github.com/AdguardTeam/dnsproxy/releases/download/v{version}/dnsproxy-windows-386-v{version}.zip',
		'https://github.com/AdguardTeam/dnsproxy/releases/download/v{version}/dnsproxy-windows-amd64-v{version}.zip',
		'https://github.com/AdguardTeam/dnsproxy/releases/download/v{version}/dnsproxy-windows-arm64-v{version}.zip',
	],
});
