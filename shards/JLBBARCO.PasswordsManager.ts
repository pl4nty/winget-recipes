export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JLBBARCO',
		repo: 'passwords-manager',
		method: 'api-latest',
		assetRegex: /^passwords-manager-windows-installer\.exe$/,
	},
});
