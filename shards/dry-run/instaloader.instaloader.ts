export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'instaloader',
		repo: 'instaloader',
	},
	urls: [
		'https://github.com/instaloader/instaloader/releases/download/v{version}/instaloader-v{version}-windows-standalone.zip',
	],
});
