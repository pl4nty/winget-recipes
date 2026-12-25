export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dividebysandwich',
		repo: 'sdroxide',
	},
	urls: [
		'https://github.com/dividebysandwich/sdroxide/releases/download/v{version}/sdroxide-v{version}-windows-x86_64.msi',
	],
});
