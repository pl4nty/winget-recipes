export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Code-Hex',
		repo: 'Neo-cowsay',
	},
	urls: [
		'https://github.com/Code-Hex/Neo-cowsay/releases/download/{github.rawTag}/cowsay_{version}_Windows_x86_64.zip',
		'https://github.com/Code-Hex/Neo-cowsay/releases/download/{github.rawTag}/cowsay_{version}_Windows_arm64.zip',
	],
});
