export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ai94iq',
		repo: 'Copyloft',
	},
	urls: [
		'https://github.com/ai94iq/Copyloft/releases/download/v{version}/Copyloft-Setup-{version}.msi',
	],
});
