export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'klembot',
		repo: 'twinejs',
	},
	urls: [
		'https://github.com/klembot/twinejs/releases/download/{version}/Twine-{version}-Windows.exe',
	],
});
