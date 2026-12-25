export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'EtherAura',
		repo: 'Kartend',
	},
	urls: [
		'https://github.com/EtherAura/Kartend/releases/download/v{version}/Kartend-{version}-windows-x64-setup.exe',
	],
});
