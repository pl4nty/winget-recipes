export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HawaiiBeach',
		repo: 'TinyNvidiaUpdateChecker',
	},
	urls: [
		'https://github.com/HawaiiBeach/TinyNvidiaUpdateChecker/releases/download/v{version}/TinyNvidiaUpdateChecker.exe',
	],
});
