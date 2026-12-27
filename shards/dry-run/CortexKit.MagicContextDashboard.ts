export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cortexkit',
		repo: 'magic-context',
		method: 'api-list',
		tagRegex: /^dashboard-v(?=\d)/,
		perPage: 100,
	},
	urls: [
		'https://github.com/cortexkit/magic-context/releases/download/{github.rawTag}/magic-context-dashboard-windows-x64.exe',
		'https://github.com/cortexkit/magic-context/releases/download/{github.rawTag}/magic-context-dashboard-windows-x64.msi',
	],
});
