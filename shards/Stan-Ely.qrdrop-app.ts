export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stan-ely',
		repo: 'qrdrop',
		tagRegex: /^app-v/,
	},
	urls: [
		'https://github.com/stan-ely/qrdrop/releases/download/{github.rawTag}/qrdrop_{version}_x64-setup.exe',
	],
});
