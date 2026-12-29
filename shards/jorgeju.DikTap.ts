export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jorgeju',
		repo: 'DikTap',
	},
	urls: [
		'https://github.com/jorgeju/DikTap/releases/download/v{version}/DikTap-{version}-win-x64.zip',
	],
});
