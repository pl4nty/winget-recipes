export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '0xsline',
		repo: 'OpenChatCut',
	},
	urls: [
		'https://github.com/0xsline/OpenChatCut/releases/download/v{version}/OpenChatCut-{version}-x64.exe',
	],
});
