export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aimotrens',
		repo: 'impulsar',
	},
	urls: [
		'https://github.com/aimotrens/impulsar/releases/download/v{version}/impulsar_windows_amd64.zip',
		'https://github.com/aimotrens/impulsar/releases/download/v{version}/impulsar_windows_arm64.zip',
	],
});
