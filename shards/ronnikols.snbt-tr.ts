export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ronnikols',
		repo: 'SNBT-AI-Localizer',
		method: 'api-sort',
		assetRegex: /^snbt-tr-Windows-Installer\.exe$/i,
	},
});
