export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'automationjp',
		repo: 'HyperDiskUsage',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/automationjp/HyperDiskUsage/releases/download/{github.rawTag}/hyperdu-windows-x86_64-generic.exe',
	],
});
