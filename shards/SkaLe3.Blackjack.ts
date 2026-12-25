export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SkaLe3',
		repo: 'Blackjack',
	},
	urls: [
		'https://github.com/SkaLe3/Blackjack/releases/download/v{version}/Blackjack-v{version}-Windows.zip',
	],
});
