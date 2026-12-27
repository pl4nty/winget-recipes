export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yuh-G',
		repo: 'rikkahub-desktop',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/yuh-G/rikkahub-desktop/releases/download/v{version}/Rikkahub_{version}_x64-setup.exe',
	],
});
