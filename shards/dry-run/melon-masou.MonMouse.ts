export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'melon-masou',
		repo: 'MonMouse',
	},
	urls: [
		'https://github.com/melon-masou/MonMouse/releases/download/v{version}/monmouse-v{version}-windows.zip',
	],
});
