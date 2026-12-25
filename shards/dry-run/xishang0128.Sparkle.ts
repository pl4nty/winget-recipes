export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xishang0128',
		repo: 'sparkle',
	},
	urls: [
		'https://github.com/xishang0128/sparkle/releases/download/{version}/sparkle-windows-{version}-x64-setup.exe',
		'https://github.com/xishang0128/sparkle/releases/download/{version}/sparkle-windows-{version}-arm64-setup.exe',
	],
});
