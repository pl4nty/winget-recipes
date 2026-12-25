export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Simprint',
		repo: 'simprint',
	},
	urls: [
		'https://github.com/Simprint/simprint/releases/download/v{version}/Simprint_{version}_x64-full-setup.exe',
		'https://github.com/Simprint/simprint/releases/download/v{version}/Simprint_{version}_arm64-full-setup.exe',
	],
});
