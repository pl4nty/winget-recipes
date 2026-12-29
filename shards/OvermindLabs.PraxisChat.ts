export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'shanmukhram',
		repo: 'praxis-chat-releases',
	},
	urls: [
		'https://github.com/shanmukhram/praxis-chat-releases/releases/download/v{version}/Praxis-Chat-Setup-{version}.exe',
	],
});
