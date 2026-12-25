export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vinaysamtani',
		repo: 'mailwing',
	},
	urls: [
		'https://github.com/vinaysamtani/mailwing/releases/download/v{version}/Mailwing.Setup.{version}.exe',
	],
});
