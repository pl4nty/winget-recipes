export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'franciscoBSalgueiro',
		repo: 'en-croissant',
	},
	urls: [
		'https://github.com/franciscoBSalgueiro/en-croissant/releases/download/{github.rawTag}/en-croissant_{version}_x64-setup.exe',
		'https://github.com/franciscoBSalgueiro/en-croissant/releases/download/{github.rawTag}/en-croissant_{version}_x64-setup.nsis.zip',
	],
});
