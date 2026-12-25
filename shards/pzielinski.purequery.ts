export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'piotrzielinski1994',
		repo: 'purequery',
	},
	urls: [
		'https://github.com/piotrzielinski1994/purequery/releases/download/v{version}/purequery_{version}_x64-setup.exe',
		'https://github.com/piotrzielinski1994/purequery/releases/download/v{version}/purequery_{version}_x64_en-US.msi',
	],
});
