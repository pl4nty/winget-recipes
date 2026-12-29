export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kewldan',
		repo: 'tether',
	},
	urls: [
		'https://github.com/kewldan/tether/releases/download/v{version}/Tether_{version}_x64-setup.exe',
	],
});
