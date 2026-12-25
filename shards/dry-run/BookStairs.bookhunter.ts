export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bookstairs',
		repo: 'bookhunter',
	},
	urls: [
		'https://github.com/bookstairs/bookhunter/releases/download/v{version}/bookhunter_{version}_windows_amd64.zip',
	],
});
