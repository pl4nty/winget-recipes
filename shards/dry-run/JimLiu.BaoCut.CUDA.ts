export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JimLiu',
		repo: 'baocut',
		method: 'api-sort',
		tagRegex: /^baocut-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/JimLiu/baocut/releases/download/{github.rawTag}/BaoCut-{version}-win-x64-cuda-setup.exe',
	],
});
