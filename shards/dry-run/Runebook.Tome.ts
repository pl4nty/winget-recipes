export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'runebookai',
		repo: 'tome',
	},
	urls: [
		'https://github.com/runebookai/tome/releases/download/{version}/Tome_{version}_x64-setup.exe',
	],
});
