export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'XmirrorSecurity',
		repo: 'OpenSCA-cli',
	},
	urls: [
		'https://github.com/XmirrorSecurity/OpenSCA-cli/releases/download/v{version}/opensca-cli-v{version}-windows-amd64.zip',
	],
});
