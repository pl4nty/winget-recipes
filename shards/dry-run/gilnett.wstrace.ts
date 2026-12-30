export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gilnett',
		repo: 'wstrace',
	},
	urls: [
		'https://github.com/gilnett/wstrace/releases/download/v{version}/wstrace-v{version}-windows-x86_64.zip',
	],
});
