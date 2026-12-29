export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'upsun',
		repo: 'cli',
	},
	urls: [
		'https://github.com/upsun/cli/releases/download/v{version}/upsun_{version}_windows_amd64.zip',
	],
});
