export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'muutot',
		repo: 'Clipboard',
	},
	urls: [
		'https://github.com/muutot/Clipboard/releases/download/v{version}/Clipboard_{version}_x64-setup.exe',
		'https://github.com/muutot/Clipboard/releases/download/v{version}/Clipboard_{version}_x64_en-US.msi',
	],
});
