export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'alsofelix',
		repo: 'crabdrop',
	},
	urls: [
		'https://github.com/alsofelix/crabdrop/releases/download/v{version}/crabdrop_{version}_x64-setup.exe',
		'https://github.com/alsofelix/crabdrop/releases/download/v{version}/crabdrop_{version}_x64_en-US.msi',
	],
});
