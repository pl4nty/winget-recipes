export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mistralai',
		repo: 'mistral-vibe',
	},
	urls: [
		'https://github.com/mistralai/mistral-vibe/releases/download/v{version}/vibe-acp-windows-x86_64-{version}.zip',
	],
});
