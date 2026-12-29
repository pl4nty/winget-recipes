export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hahwul',
		repo: 'hwaro',
	},
	urls: [
		'https://github.com/hahwul/hwaro/releases/download/v{version}/hwaro-v{version}-windows-x86_64.exe',
	],
});
