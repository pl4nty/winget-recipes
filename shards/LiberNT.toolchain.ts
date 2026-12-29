export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ahmedarif193',
		repo: 'winget-rosbe',
	},
	urls: [
		'https://github.com/ahmedarif193/winget-rosbe/releases/download/v{version}/rosbe-bootstrapper-{version}-win-x64.zip',
	],
});
