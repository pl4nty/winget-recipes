export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'the-arizul',
		repo: 'PingKmon',
	},
	urls: [
		'https://github.com/the-arizul/PingKmon/releases/download/v{version}/PingKmon_{version}_x64-setup.exe',
	],
});
