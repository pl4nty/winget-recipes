export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sean908',
		repo: 'PortReleasor',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/sean908/PortReleasor/releases/download/v{version}/prls-windows-amd64.exe',
		'https://github.com/sean908/PortReleasor/releases/download/v{version}/prls-windows-arm64.exe',
	],
});
