export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pocketgull-app',
		repo: 'pocketgull-font',
	},
	urls: [
		'https://github.com/pocketgull-app/pocketgull-font/releases/download/v{version}/PocketGull-Font-Setup-v{version}.exe',
	],
});
