export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DiRoots-Limited',
		repo: 'DiRoots.Civil3D.Releases',
		method: 'api-sort',
		assetRegex: /^(?:C\d+D\.Products\-\d+\.\d+\.\d+\.exe)$/i,
	},
});
