export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Netherstone-HQ',
		repo: 'Netherstone',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/Netherstone-HQ/Netherstone/releases/download/v{version}/Netherstone_{version}_x64-setup.exe',
	],
});
