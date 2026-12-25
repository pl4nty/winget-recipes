export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zendev-sh',
		repo: 'zenflow',
	},
	urls: [
		'https://github.com/zendev-sh/zenflow/releases/download/v{version}/zenflow_{version}_windows_x86_64.zip',
	],
});
