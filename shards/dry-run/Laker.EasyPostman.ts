export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lakernote',
		repo: 'easy-postman',
	},
	urls: [
		'https://github.com/lakernote/easy-postman/releases/download/v{version}/EasyPostman-{version}-windows-x64.exe',
	],
});
