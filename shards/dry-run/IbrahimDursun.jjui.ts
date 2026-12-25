export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'idursun',
		repo: 'jjui',
	},
	urls: [
		'https://github.com/idursun/jjui/releases/download/v{version}/jjui-{version}-windows-amd64.zip',
		'https://github.com/idursun/jjui/releases/download/v{version}/jjui-{version}-windows-arm64.zip',
	],
});
