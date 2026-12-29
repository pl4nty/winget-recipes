export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zfogg',
		repo: 'ascii-chat',
	},
	urls: [
		'https://github.com/zfogg/ascii-chat/releases/download/v{version}/ascii-chat-{version}-Windows-amd64.msi',
	],
});
