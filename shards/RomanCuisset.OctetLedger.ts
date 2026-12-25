export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Roman-Cuisset',
		repo: 'octet-ledger',
	},
	urls: [
		'https://github.com/Roman-Cuisset/octet-ledger/releases/download/v{version}/OctetLedger-{version}-win-x64.zip',
		'https://github.com/Roman-Cuisset/octet-ledger/releases/download/v{version}/OctetLedger-{version}-win-arm64.zip',
	],
});
