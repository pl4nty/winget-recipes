export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Qalculate',
		repo: 'libqalculate',
	},
	urls: [
		'https://github.com/Qalculate/libqalculate/releases/download/v{version}/qalculate-{version}-x64.msi',
	],
});
