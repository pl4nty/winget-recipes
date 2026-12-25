export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'orbatschow',
		repo: 'kontext',
	},
	urls: [
		'https://github.com/orbatschow/kontext/releases/download/v{version}/kontext_Windows_x86_64.zip',
		'https://github.com/orbatschow/kontext/releases/download/v{version}/kontext_Windows_arm64.zip',
	],
});
