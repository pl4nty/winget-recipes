export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stescobedo92',
		repo: 'az-dashboard',
	},
	urls: [
		'https://github.com/stescobedo92/az-dashboard/releases/download/v{version}/azdash-windows-x64.zip',
	],
});
