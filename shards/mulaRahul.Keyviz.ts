export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mulaRahul',
		repo: 'keyviz',
	},
	urls: [
		'https://github.com/mulaRahul/keyviz/releases/download/v{version}/keyviz_{version}_windows.msi',
	],
});
