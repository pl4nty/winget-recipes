export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Cimos',
		repo: 'etchy',
	},
	urls: [
		'https://github.com/Cimos/etchy/releases/download/v{version}/etchy-viewer-v{version}-windows-x86_64.msi',
	],
});
