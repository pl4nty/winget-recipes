export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stablyai',
		repo: 'orca',
	},
	urls: [
		'https://github.com/stablyai/orca/releases/download/v{version}/orca-windows-setup.exe',
		'https://github.com/stablyai/orca/releases/download/v{version}/orca-windows-setup-arm64.exe',
	],
});
