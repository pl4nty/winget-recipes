export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'iammodev',
		repo: 'YAKC',
	},
	urls: [
		'https://github.com/iammodev/YAKC/releases/download/{github.rawTag}/YAKC_{version}_arm64-setup.exe',
		'https://github.com/iammodev/YAKC/releases/download/{github.rawTag}/YAKC_{version}_x64-setup.exe',
		'https://github.com/iammodev/YAKC/releases/download/{github.rawTag}/YAKC_{version}_arm64_en-US.msi',
		'https://github.com/iammodev/YAKC/releases/download/{github.rawTag}/YAKC_{version}_x64_en-US.msi',
	],
});
