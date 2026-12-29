export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aaina-world',
		repo: 'aaina-desktop',
	},
	urls: [
		'https://github.com/aaina-world/aaina-desktop/releases/download/v{version}/Aaina.Desktop_{version}_x64-setup.exe',
		'https://github.com/aaina-world/aaina-desktop/releases/download/v{version}/Aaina.Desktop_{version}_x64_en-US.msi',
	],
});
