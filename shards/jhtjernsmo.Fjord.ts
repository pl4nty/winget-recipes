export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jhtjernsmo',
		repo: 'fjord',
	},
	urls: [
		'https://github.com/jhtjernsmo/fjord/releases/download/v{version}/Fjord_{version}_x64-setup.exe',
		'https://github.com/jhtjernsmo/fjord/releases/download/v{version}/Fjord_{version}_x64_en-US.msi',
	],
});
