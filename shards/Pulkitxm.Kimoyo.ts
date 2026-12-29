export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'getEdith',
		repo: 'kimoyo',
	},
	urls: [
		'https://github.com/getEdith/kimoyo/releases/download/v{version}/kimoyo-windows-x86_64.zip',
	],
});
