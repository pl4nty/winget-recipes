export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KBroneZ',
		repo: 'tavern-ledger',
	},
	urls: [
		'https://github.com/KBroneZ/tavern-ledger/releases/download/v{version}/TavernLedger_{version}_x64-setup.exe',
	],
});
