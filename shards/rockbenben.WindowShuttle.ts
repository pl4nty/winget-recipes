export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rockbenben',
		repo: 'WindowShuttle',
	},
	urls: [
		'https://github.com/rockbenben/WindowShuttle/releases/download/v{version}/WindowShuttle-v{version}-win-x64.zip',
	],
});
