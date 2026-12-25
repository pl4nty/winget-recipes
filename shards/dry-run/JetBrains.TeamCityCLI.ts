export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JetBrains',
		repo: 'teamcity-cli',
	},
	urls: [
		'https://github.com/JetBrains/teamcity-cli/releases/download/v{version}/teamcity_{version}_windows_arm64.zip',
		'https://github.com/JetBrains/teamcity-cli/releases/download/v{version}/teamcity_{version}_windows_x86_64.zip',
	],
});
