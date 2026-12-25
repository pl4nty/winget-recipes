export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hyeonbungi',
		repo: 'sync-ai-clis',
	},
	urls: [
		'https://github.com/hyeonbungi/sync-ai-clis/releases/download/v{version}/sync-ai-clis-x86_64-pc-windows-msvc.msi',
	],
});
