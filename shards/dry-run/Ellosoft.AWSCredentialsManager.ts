export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ellosoft',
		repo: 'aws-cred-mgr',
	},
	urls: [
		'https://github.com/ellosoft/aws-cred-mgr/releases/download/{version}/aws-cred-mgr-win-x64.zip',
		'https://github.com/ellosoft/aws-cred-mgr/releases/download/{version}/aws-cred-mgr-win-x64.exe',
	],
});
