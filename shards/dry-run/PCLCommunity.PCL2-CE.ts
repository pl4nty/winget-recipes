export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PCL-Community',
		repo: 'PCL-CE',
	},
	urls: [
		'https://github.com/PCL-Community/PCL-CE/releases/download/v{version}/PCL2_CE_Release_x64.exe',
		'https://github.com/PCL-Community/PCL-CE/releases/download/v{version}/PCL2_CE_Release_ARM64.exe',
	],
});
