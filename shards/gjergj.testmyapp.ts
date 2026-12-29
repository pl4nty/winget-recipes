export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Gjergj',
		repo: 'testmyapp',
	},
	urls: [
		'https://github.com/Gjergj/testmyapp/releases/download/v{version}/testmyapp_Windows_arm64.zip',
		'https://github.com/Gjergj/testmyapp/releases/download/v{version}/testmyapp_Windows_x86_64.zip',
	],
});
