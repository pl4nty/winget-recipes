export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jishnuteegala',
		repo: 'git-chunks',
	},
	urls: [
		'https://github.com/jishnuteegala/git-chunks/releases/download/v{version}/git-chunks_{version}_windows_arm64.zip',
		'https://github.com/jishnuteegala/git-chunks/releases/download/v{version}/git-chunks_{version}_windows_amd64.zip',
	],
});
