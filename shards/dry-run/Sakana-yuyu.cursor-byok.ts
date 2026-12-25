export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Sakana-yuyu',
		repo: 'cursor-byok',
	},
	urls: [
		'https://github.com/Sakana-yuyu/cursor-byok/releases/download/v{version}/cursor-byok-{version}-windows-x32-installer.exe',
		'https://github.com/Sakana-yuyu/cursor-byok/releases/download/v{version}/cursor-byok-{version}-windows-x64-installer.exe',
		'https://github.com/Sakana-yuyu/cursor-byok/releases/download/v{version}/cursor-byok-{version}-windows-arm64-installer.exe',
	],
});
