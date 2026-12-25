export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'essenciary',
		repo: 'githical',
	},
	urls: [
		'https://github.com/essenciary/githical/releases/download/v{version}/githical_v{version}_windows_amd64.zip',
		'https://github.com/essenciary/githical/releases/download/v{version}/githical_v{version}_windows_arm64.zip',
	],
});
