export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'suzuki-shunsuke',
		repo: 'circleci-config-merge',
	},
	urls: [
		'https://github.com/suzuki-shunsuke/circleci-config-merge/releases/download/v{version}/circleci-config-merge_{version}_windows_arm64.zip',
		'https://github.com/suzuki-shunsuke/circleci-config-merge/releases/download/v{version}/circleci-config-merge_{version}_windows_amd64.zip',
	],
});
