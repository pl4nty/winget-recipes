export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'avivsinai',
		repo: 'bitbucket-cli',
	},
	urls: [
		'https://github.com/avivsinai/bitbucket-cli/releases/download/v{version}/bkt_{version}_windows_x86_64.zip',
	],
});
