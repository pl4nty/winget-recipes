export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'itchyny',
		repo: 'mmv',
	},
	urls: [
		'https://github.com/itchyny/mmv/releases/download/v{version}/mmv_v{version}_windows_amd64.zip',
		'https://github.com/itchyny/mmv/releases/download/v{version}/mmv_v{version}_windows_arm64.zip',
	],
});
