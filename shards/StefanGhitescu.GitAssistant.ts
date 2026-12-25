export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ONEoo7',
		repo: 'ai_tools_git_assistant',
	},
	urls: [
		'https://github.com/ONEoo7/ai_tools_git_assistant/releases/download/v{version}/git-assistant-{version}-noupdate-user-windows-x64-setup.exe',
	],
});
