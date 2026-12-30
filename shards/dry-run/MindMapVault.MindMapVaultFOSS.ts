export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mindmapvault',
		repo: 'mindmapvault-foss',
	},
	urls: [
		'https://downloads.mindmapvault.com/foss/windows/{version}/MindMapVault-FOSS_{version}_x64-setup.exe',
	],
});
