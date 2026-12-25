export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'harumiWeb',
		repo: 'eitango',
	},
	urls: [
		'https://github.com/harumiWeb/eitango/releases/download/v{version}/eitango_{version}_windows_x86_64.zip',
	],
});
