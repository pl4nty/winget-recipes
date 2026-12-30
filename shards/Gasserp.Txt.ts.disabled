export default defineShard({
	strategy: 'github-release',
	version: { source: 'product' },
	github: {
		owner: 'gasserp',
		repo: 'textory-tools',
		method: 'api-list',
		tagRegex: /^cli-v/,
		assetRegex: /^txt-windows-amd64\.exe$/,
	},
});
