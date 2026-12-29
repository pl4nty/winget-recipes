export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'leandrop2103',
		repo: 'rping',
	},
	urls: [
		'https://github.com/leandrop2103/rping/releases/download/v{version}/rping.exe',
	],
});
