export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gkstmdahr',
		repo: '4Dir',
	},
	urls: [
		'https://github.com/gkstmdahr/4Dir/releases/download/v{version}/4Dir_v{version}.zip',
	],
});
