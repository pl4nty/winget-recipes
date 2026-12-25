export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dividebysandwich',
		repo: 'torrentoxide',
	},
	urls: [
		'https://github.com/dividebysandwich/torrentoxide/releases/download/v{version}/torrentoxide-{version}-windows-x86_64.msi',
	],
});
