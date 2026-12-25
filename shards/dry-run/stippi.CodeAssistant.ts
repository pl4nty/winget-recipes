export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stippi',
		repo: 'code-assistant',
	},
	urls: [
		'https://github.com/stippi/code-assistant/releases/download/v{version}/code-assistant-windows-x86_64.zip',
	],
});
