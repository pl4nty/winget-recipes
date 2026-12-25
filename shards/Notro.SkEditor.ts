export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SkEditorTeam',
		repo: 'SkEditor',
		method: 'api-list',
		assetRegex: /^SkEditorInstaller\.msi$/i,
	},
});
