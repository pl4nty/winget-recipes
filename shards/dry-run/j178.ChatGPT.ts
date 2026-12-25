export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'j178',
		repo: 'chatgpt',
	},
	urls: [
		'https://github.com/j178/chatgpt/releases/download/v{version}/chatgpt_Windows_x86_64.zip',
		'https://github.com/j178/chatgpt/releases/download/v{version}/chatgpt_Windows_arm64.zip',
	],
});
