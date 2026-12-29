export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Siba79',
		repo: 'jRN',
	},
	urls: [
		'https://github.com/Siba79/jRN/releases/download/v{version}/jRN_v{version}_Windows_x64_portable.zip',
	],
});
