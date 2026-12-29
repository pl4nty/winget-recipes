export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dustinblackman',
		repo: 'oatmeal',
	},
	urls: [
		'https://github.com/dustinblackman/oatmeal/releases/download/v{version}/oatmeal_{version}_windows_arm64.zip',
		'https://github.com/dustinblackman/oatmeal/releases/download/v{version}/oatmeal_{version}_windows_amd64.zip',
	],
});
