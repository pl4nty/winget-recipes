export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'misxzaiz',
		repo: 'Polaris',
		method: 'api-list',
		tagRegex: /^v(?=\d)/,
	},
	urls: [
		'https://github.com/misxzaiz/Polaris/releases/download/v{version}/polaris_{version}_x64_en-US.msi',
	],
});
