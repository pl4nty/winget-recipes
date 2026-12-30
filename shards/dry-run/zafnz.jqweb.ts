export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zafnz',
		repo: 'jqweb',
	},
	urls: [
		'https://github.com/zafnz/jqweb/releases/download/v{version}/jqweb_{version}_windows_arm64.zip',
		'https://github.com/zafnz/jqweb/releases/download/v{version}/jqweb_{version}_windows_amd64.zip',
	],
});
