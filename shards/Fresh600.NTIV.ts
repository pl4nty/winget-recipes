export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Fresh600',
		repo: 'NTIV',
	},
	urls: [
		'https://github.com/Fresh600/NTIV/releases/download/v{version}/NTIV-{version}-windows-x64.zip',
	],
});
