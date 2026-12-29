export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'YueMiyuki',
		repo: 'Risuko',
	},
	urls: [
		'https://github.com/YueMiyuki/Risuko/releases/download/v{version}/risuko-cli-win32-x64.zip',
	],
});
