export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ahmedarif193',
		repo: 'winget-rosbe',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v/,
	},
	urls: [
		'https://github.com/ahmedarif193/winget-rosbe/releases/download/v{version}/rosbe-bootstrapper-{version}-win-x64.zip',
	],
});
