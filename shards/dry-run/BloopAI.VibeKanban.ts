export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BloopAI',
		repo: 'vibe-kanban',
	},
	urls: [
		'https://github.com/BloopAI/vibe-kanban/releases/download/v{version}/windows-x64-vibe-kanban.zip',
		'https://github.com/BloopAI/vibe-kanban/releases/download/v{version}/windows-arm64-vibe-kanban.zip',
	],
});
