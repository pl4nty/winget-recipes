export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pokanop',
		repo: 'nostromo',
	},
	urls: [
		'https://github.com/pokanop/nostromo/releases/download/v{version}/nostromo_Windows_i386.zip',
		'https://github.com/pokanop/nostromo/releases/download/v{version}/nostromo_Windows_x86_64.zip',
		'https://github.com/pokanop/nostromo/releases/download/v{version}/nostromo_Windows_arm64.zip',
	],
});
