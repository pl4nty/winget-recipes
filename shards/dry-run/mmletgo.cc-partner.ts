export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mmletgo',
		repo: 'cc-partner',
	},
	urls: [
		'https://github.com/mmletgo/cc-partner/releases/download/v{version}/cc-partner_{version}_x64-setup.exe',
	],
});
