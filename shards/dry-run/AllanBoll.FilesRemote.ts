export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'allanrbo',
		repo: 'filesremote',
	},
	urls: [
		'https://github.com/allanrbo/filesremote/releases/download/v{version}/filesremote-{version}-Windows-x86_64-static.zip',
	],
});
