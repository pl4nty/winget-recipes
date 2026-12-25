export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PCL-Community',
		repo: 'PCL-CE',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/PCL-Community/PCL-CE/releases/download/v{version}/PCL2_CE_Beta_x64.exe',
		'https://github.com/PCL-Community/PCL-CE/releases/download/v{version}/PCL2_CE_Beta_ARM64.exe',
	],
});
