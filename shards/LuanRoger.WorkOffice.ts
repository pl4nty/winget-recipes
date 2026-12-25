export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LuanRoger',
		repo: 'WorkOffice',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/LuanRoger/WorkOffice/releases/download/{github.rawTag}/workoffice-{version}-x86_64.msi',
	],
});
