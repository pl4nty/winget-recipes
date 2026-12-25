export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'natesales',
		repo: 'q',
	},
	urls: [
		'https://github.com/natesales/q/releases/download/v{version}/q_{version}_windows_amd64.zip',
		'https://github.com/natesales/q/releases/download/v{version}/q_{version}_windows_arm64.zip',
	],
});
