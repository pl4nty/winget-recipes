export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'phcode-dev',
		repo: 'phoenix-desktop',
		tagRegex: /^prod-app-v/,
	},
	urls: [
		'https://github.com/phcode-dev/phoenix-desktop/releases/download/{github.rawTag}/Phoenix.Code_{version}_x64-setup.exe',
	],
});
