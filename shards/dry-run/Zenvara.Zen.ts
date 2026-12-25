export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zenvara-platform',
		repo: 'cli',
	},
	urls: ['https://github.com/zenvara-platform/cli/releases/download/{version}/zen-win-x64.zip'],
});
