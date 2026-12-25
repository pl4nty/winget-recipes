export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SimonSchubert',
		repo: 'Kai',
	},
	urls: [
		'https://github.com/SimonSchubert/Kai/releases/download/v{version}/Kai-{version}-windows.msi',
	],
});
