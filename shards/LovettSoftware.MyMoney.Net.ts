export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MoneyTools',
		repo: 'MyMoney.Net',
	},
	urls: [
		'https://github.com/MoneyTools/MyMoney.Net/releases/download/{github.rawTag}/MoneyPackage_{version}_x64.msixbundle',
	],
});
