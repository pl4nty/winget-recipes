export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gkstmdahr',
		repo: '4Dir',
	},
	urls: [
		{
			url: 'https://github.com/gkstmdahr/4Dir/releases/download/v{version}/4Dir_v{version}.zip',
			overrides: { Architecture: 'x64' },
		},
	],
});
