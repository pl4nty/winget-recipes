export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bakkensoftware',
		repo: 'chitchat-releases',
	},
	urls: [
		'https://github.com/bakkensoftware/chitchat-releases/releases/download/v{version}/chitchat-setup-{version}.exe',
	],
});
