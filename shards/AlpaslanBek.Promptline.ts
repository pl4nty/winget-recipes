export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bekalpaslan',
		repo: 'promptline',
	},
	urls: [
		'https://github.com/bekalpaslan/promptline/releases/download/{github.rawTag}/Promptline_{version}_x64-setup.exe',
	],
});
