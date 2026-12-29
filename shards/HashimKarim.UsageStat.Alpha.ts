export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hashimkarim',
		repo: 'usagestat',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/hashimkarim/usagestat/releases/download/v{version}/usagestat-windows-x86_64.zip',
	],
});
