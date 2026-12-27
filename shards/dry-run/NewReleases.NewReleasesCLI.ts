export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'newreleasesio',
		repo: 'cli-go',
	},
	urls: [
		'https://github.com/newreleasesio/cli-go/releases/download/v{version}/newreleases-windows-386.exe',
		'https://github.com/newreleasesio/cli-go/releases/download/v{version}/newreleases-windows-amd64.exe',
		'https://github.com/newreleasesio/cli-go/releases/download/v{version}/newreleases-windows-armv6.exe',
	],
});
