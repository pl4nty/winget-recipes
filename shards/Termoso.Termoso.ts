export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'termoso',
		repo: 'termoso',
	},
	urls: [
		'https://github.com/termoso/termoso/releases/download/v{version}/Termoso_{version}_x64_en-US.msi',
		'https://github.com/termoso/termoso/releases/download/v{version}/Termoso_{version}_arm64_en-US.msi',
		'https://github.com/termoso/termoso/releases/download/v{version}/Termoso_{version}_x64-setup.exe',
		'https://github.com/termoso/termoso/releases/download/v{version}/Termoso_{version}_arm64-setup.exe',
	],
});
