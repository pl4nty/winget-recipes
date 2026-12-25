export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Gryt-chat',
		repo: 'gryt',
	},
	urls: [
		'https://github.com/Gryt-chat/gryt/releases/download/{github.rawTag}/Gryt-Chat-{version}-win-x64.exe',
	],
});
