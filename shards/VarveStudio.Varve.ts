export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'varvedesign',
		repo: 'varve',
		method: 'api-sort',
		tagRegex: /^v?(?=\d)/,
		perPage: 100,
	},
	urls: [
		'https://github.com/varvedesign/varve/releases/download/v{version}/Varve-{version}-windows-x86_64.exe',
		'https://github.com/varvedesign/varve/releases/download/v{version}/Varve-{version}-windows-aarch64.exe',
	],
});
