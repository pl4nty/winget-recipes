export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'EcoPasteHub',
		repo: 'EcoPaste',
	},
	urls: [
		'https://github.com/EcoPasteHub/EcoPaste/releases/download/v{version}/EcoPaste_{version}_x64-setup.exe',
		'https://github.com/EcoPasteHub/EcoPaste/releases/download/v{version}/EcoPaste_{version}_arm64-setup.exe',
	],
});
