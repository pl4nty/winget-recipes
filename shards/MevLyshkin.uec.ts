export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Leinnan',
		repo: 'uec',
	},
	urls: [
		'https://github.com/Leinnan/uec/releases/download/{github.rawTag}/uec-{version}-x86_64.msi',
	],
});
