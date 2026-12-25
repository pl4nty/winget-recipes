export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'atom',
		repo: 'atom',
		method: 'api-list',
		kind: 'prerelease',
		assetRegex: /^AtomSetup(?:-x64)?\.exe$/i,
	},
});
