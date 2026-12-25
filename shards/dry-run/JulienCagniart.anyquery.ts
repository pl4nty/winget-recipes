export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'julien040',
		repo: 'anyquery',
	},
	urls: [
		'https://github.com/julien040/anyquery/releases/download/{version}/anyquery_{version}_windows_amd64.zip',
	],
});
