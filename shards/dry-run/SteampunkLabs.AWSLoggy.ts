export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aegixx',
		repo: 'aws-loggy',
	},
	urls: [
		'https://github.com/aegixx/aws-loggy/releases/download/v{version}/Loggy-{version}-windows-x86_64.msi',
	],
});
