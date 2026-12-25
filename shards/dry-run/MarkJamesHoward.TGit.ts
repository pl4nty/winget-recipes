export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MarkJamesHoward',
		repo: 'TGit',
	},
	urls: [
		'https://github.com/MarkJamesHoward/TGit/releases/download/v{version}/TGit-{version}-win-x64.zip',
		'https://github.com/MarkJamesHoward/TGit/releases/download/v{version}/TGit-{version}-win-arm64.zip',
	],
});
