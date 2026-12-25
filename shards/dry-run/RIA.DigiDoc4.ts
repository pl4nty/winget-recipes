export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'open-eid',
		repo: 'DigiDoc4-Client',
	},
	urls: [
		'https://github.com/open-eid/DigiDoc4-Client/releases/download/v{version}/Digidoc4-{version}.5443.x64.qt.msi',
	],
});
