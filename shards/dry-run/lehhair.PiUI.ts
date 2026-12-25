export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lehhair',
		repo: 'PiUI',
	},
	urls: [
		'https://github.com/lehhair/PiUI/releases/download/v{version}/PiUI_{version}_x64-setup.exe',
	],
});
