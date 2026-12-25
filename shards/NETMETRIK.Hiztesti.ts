export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'netmetrik',
		repo: 'hiztesti-cli',
	},
	urls: [
		'https://github.com/netmetrik/hiztesti-cli/releases/download/v{version}/hiztesti-windows-x86_64.zip',
	],
});
