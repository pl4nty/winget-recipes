export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rhshourav',
		repo: 'HydraCast',
	},
	urls: [
		'https://github.com/rhshourav/HydraCast/releases/download/v{version}/HydraCast-{version}-Setup.exe',
	],
});
