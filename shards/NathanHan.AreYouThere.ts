export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nathanatgit',
		repo: 'AreYouThere',
	},
	urls: [
		'https://github.com/nathanatgit/AreYouThere/releases/download/v{version}/AreYouThere-{version}-win-x64.msi',
		'https://github.com/nathanatgit/AreYouThere/releases/download/v{version}/AreYouThere-{version}-win-x86.msi',
		'https://github.com/nathanatgit/AreYouThere/releases/download/v{version}/AreYouThere-{version}-win-arm64.msi',
	],
});
