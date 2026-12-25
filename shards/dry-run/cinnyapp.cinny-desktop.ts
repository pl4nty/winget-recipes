export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cinnyapp',
		repo: 'cinny-desktop',
	},
	urls: [
		'https://github.com/cinnyapp/cinny-desktop/releases/download/v{version}/Cinny_desktop-x86_64.msi',
	],
});
