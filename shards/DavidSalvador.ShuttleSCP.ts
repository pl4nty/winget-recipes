export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dsalvado',
		repo: 'shuttlescp',
	},
	urls: [
		'https://github.com/dsalvado/shuttlescp/releases/download/v{version}/ShuttleSCP-{version}-windows-x64-setup.exe',
	],
});
