export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chenqi92',
		repo: 'Pier-X',
	},
	urls: [
		'https://github.com/chenqi92/Pier-X/releases/download/{github.rawTag}/Pier-X_{version}_arm64-setup.exe',
		'https://github.com/chenqi92/Pier-X/releases/download/{github.rawTag}/Pier-X_{version}_x64-setup.exe',
		'https://github.com/chenqi92/Pier-X/releases/download/{github.rawTag}/Pier-X_{version}_arm64_en-US.msi',
		'https://github.com/chenqi92/Pier-X/releases/download/{github.rawTag}/Pier-X_{version}_x64_en-US.msi',
	],
});
