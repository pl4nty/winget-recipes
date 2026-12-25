export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MaaAssistantArknights',
		repo: 'maa-cli',
	},
	urls: [
		'https://github.com/MaaAssistantArknights/maa-cli/releases/download/v{version}/maa_cli-v{version}-x86_64-pc-windows-msvc-winget.zip',
		'https://github.com/MaaAssistantArknights/maa-cli/releases/download/v{version}/maa_cli-v{version}-aarch64-pc-windows-msvc-winget.zip',
	],
});
