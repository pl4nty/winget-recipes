export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MoonshotAI',
		repo: 'kimi-cli',
	},
	urls: [
		'https://github.com/MoonshotAI/kimi-cli/releases/download/{version}/kimi-{version}-x86_64-pc-windows-msvc.zip',
	],
});
