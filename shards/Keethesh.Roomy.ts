export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'keethesh',
		repo: 'roomy-releases',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/keethesh/roomy-releases/releases/download/v{version}/Roomy_{version}_x64-setup.exe',
		'https://github.com/keethesh/roomy-releases/releases/download/v{version}/Roomy_{version}_arm64-setup.exe',
	],
});
