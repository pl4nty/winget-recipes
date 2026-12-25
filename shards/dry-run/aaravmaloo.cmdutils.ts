export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aaravmaloo',
		repo: 'cmdutils',
	},
	urls: [
		'https://github.com/aaravmaloo/cmdutils/releases/download/v{version}/cmdutils-v{version}-windows_x64.zip',
	],
});
