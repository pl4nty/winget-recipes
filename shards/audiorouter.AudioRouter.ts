export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MrDesjardins',
		repo: 'audiorouter',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/MrDesjardins/audiorouter/releases/download/v{version}/AudioRouter_{version}_x64-setup.exe',
	],
});
