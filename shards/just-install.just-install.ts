export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'just-install',
		repo: 'just-install',
		method: 'api-sort',
		assetRegex: /^(?:just\-install\.exe|just\-install\.msi)$/i,
	},
});
