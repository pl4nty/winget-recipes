export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'beekeeper-studio',
		repo: 'beekeeper-studio',
	},
	urls: [
		'https://github.com/beekeeper-studio/beekeeper-studio/releases/download/v{version}/Beekeeper-Studio-Setup-{version}.exe',
		'https://github.com/beekeeper-studio/beekeeper-studio/releases/download/v{version}/Beekeeper-Studio-Setup-{version}-arm64.exe',
	],
});
