export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TheR7angelo',
		repo: 'MyExpenses',
	},
	urls: [
		'https://github.com/TheR7angelo/MyExpenses/releases/download/{github.rawTag}/MyExpensesUserSetup.x64.exe',
		'https://github.com/TheR7angelo/MyExpenses/releases/download/{github.rawTag}/MyExpensesUserSetup.arm64.exe',
	],
});
