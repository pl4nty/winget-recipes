export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ezhassen',
		repo: 'Maktaby',
	},
	urls: [
		'https://github.com/ezhassen/Maktaby/releases/download/v{version}/Maktaby-{version}-x64-setup-full.exe',
		'https://github.com/ezhassen/Maktaby/releases/download/v{version}/Maktaby-{version}-arm64-setup-full.exe',
	],
});
