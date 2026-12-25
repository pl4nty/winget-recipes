export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'widelands',
		repo: 'widelands',
	},
	urls: [
		'https://github.com/widelands/widelands/releases/download/v{version}/Widelands-{version}-x64.exe',
		'https://github.com/widelands/widelands/releases/download/v{version}/Widelands-{version}-x86.exe',
		'https://github.com/widelands/widelands/releases/download/v{version}/Widelands-{version}-arm64.exe',
	],
});
