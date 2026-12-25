export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Divaaaan',
		repo: 'tenebra',
	},
	urls: [
		'https://github.com/Divaaaan/tenebra/releases/download/v{version}/Tenebra_{version}_x64-setup.exe',
	],
});
