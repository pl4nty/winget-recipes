export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '70cacao',
		repo: 'Orynex',
	},
	urls: [
		'https://github.com/70cacao/Orynex/releases/download/v{version}/Orynex_{version}_x64-setup.exe',
	],
});
