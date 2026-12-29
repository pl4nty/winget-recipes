export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fupdec',
		repo: 'mediaChips',
		method: 'api-latest',
		assetRegex: /Windows.*Installer.*\.exe$/i,
	},
});
