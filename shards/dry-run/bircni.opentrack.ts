export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bircni',
		repo: 'aitrack',
	},
	urls: [
		'https://github.com/bircni/aitrack/releases/download/v{version}/opentrack_{version}_x64-setup.exe',
	],
});
