export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pimalaya',
		repo: 'himalaya',
	},
	urls: [
		'https://github.com/pimalaya/himalaya/releases/download/v{version}/himalaya.x86_64-windows.zip',
	],
});
