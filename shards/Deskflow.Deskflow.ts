export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'deskflow',
		repo: 'deskflow',
	},
	urls: [
		'https://github.com/deskflow/deskflow/releases/download/{github.rawTag}/deskflow-{version}-win-x64.msi',
		'https://github.com/deskflow/deskflow/releases/download/{github.rawTag}/deskflow-{version}-win-arm64.msi',
	],
});
