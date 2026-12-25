export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vantixxcode',
		repo: 'Stardesk-Releases',
		method: 'api-latest',
		assetRegex: /^StarDesk_Setup_.*\.exe$/i,
	},
});
