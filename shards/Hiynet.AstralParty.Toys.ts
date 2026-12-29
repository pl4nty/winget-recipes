export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'higashitaniyume',
		repo: 'AstralParty.Toys',
	},
	urls: [
		'https://github.com/higashitaniyume/AstralParty.Toys/releases/download/v{version}/AstralParty.Toys-v{version}-win-x64-framework-dependent-installer.exe',
	],
});
