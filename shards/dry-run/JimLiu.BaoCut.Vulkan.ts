export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JimLiu',
		repo: 'baocut',
		tagRegex: /^baocut-v/,
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/JimLiu/baocut/releases/download/{github.rawTag}/BaoCut-{version}-win-x64-vulkan-setup.exe',
	],
});
