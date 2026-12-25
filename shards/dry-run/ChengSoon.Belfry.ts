export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ChengSoon',
		repo: 'belfry-desktop',
	},
	urls: [
		'https://github.com/ChengSoon/belfry-desktop/releases/download/v{version}/Belfry_{version}_x64-setup.exe',
		'https://github.com/ChengSoon/belfry-desktop/releases/download/v{version}/Belfry_{version}_x64_en-US.msi',
	],
});
