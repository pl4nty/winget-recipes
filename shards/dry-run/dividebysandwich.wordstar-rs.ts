export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dividebysandwich',
		repo: 'wordstar-rs',
	},
	urls: [
		'https://github.com/dividebysandwich/wordstar-rs/releases/download/v{version}/wordstar-rs-{version}-x86_64.msi',
	],
});
