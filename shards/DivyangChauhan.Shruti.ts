export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'divyangchauhan',
		repo: 'Shruti',
	},
	urls: [
		'https://github.com/divyangchauhan/Shruti/releases/download/v{version}/Shruti-{version}-x64.zip',
	],
});
