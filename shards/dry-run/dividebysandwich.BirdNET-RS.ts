export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dividebysandwich',
		repo: 'birdnet-rs',
	},
	urls: [
		'https://github.com/dividebysandwich/birdnet-rs/releases/download/v{version}/birdnet-rs-{version}-windows-x64.msi',
	],
});
