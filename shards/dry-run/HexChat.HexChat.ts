export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hexchat',
		repo: 'hexchat',
	},
	urls: [
		'https://github.com/hexchat/hexchat/releases/download/v{version}/HexChat.{version}.x86.exe',
		'https://github.com/hexchat/hexchat/releases/download/v{version}/HexChat.{version}.x64.exe',
	],
});
