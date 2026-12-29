export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ridoyf',
		repo: 'unhoard',
	},
	urls: [
		'https://github.com/ridoyf/unhoard/releases/download/v{version}/unhoard-amd64-installer.exe',
	],
});
