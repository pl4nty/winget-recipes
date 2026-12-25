export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'piotrzielinski1994',
		repo: 'puredeck',
	},
	urls: [
		'https://github.com/piotrzielinski1994/puredeck/releases/download/v{version}/puredeck_{version}_x64-setup.exe',
		'https://github.com/piotrzielinski1994/puredeck/releases/download/v{version}/puredeck_{version}_x64_en-US.msi',
	],
});
