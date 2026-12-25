export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DingTalk-Real-AI',
		repo: 'dingtalk-workspace-cli',
	},
	urls: [
		'https://github.com/DingTalk-Real-AI/dingtalk-workspace-cli/releases/download/v{version}/dws-windows-amd64.zip',
		'https://github.com/DingTalk-Real-AI/dingtalk-workspace-cli/releases/download/v{version}/dws-windows-arm64.zip',
	],
});
