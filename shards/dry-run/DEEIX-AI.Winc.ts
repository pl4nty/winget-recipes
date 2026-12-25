export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DEEIX-AI',
		repo: 'Winc',
	},
	urls: [
		'https://github.com/DEEIX-AI/Winc/releases/download/v{version}/Winc-{version}-windows-x64-setup.exe',
		'https://github.com/DEEIX-AI/Winc/releases/download/v{version}/Winc-{version}-windows-x64.msi',
	],
});
