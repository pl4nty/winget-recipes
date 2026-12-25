export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wilddogjp',
		repo: 'openbpx',
	},
	urls: [
		'https://github.com/wilddogjp/openbpx/releases/download/v{version}/bpx_{version}_windows_amd64.zip',
		'https://github.com/wilddogjp/openbpx/releases/download/v{version}/bpx_{version}_windows_arm64.zip',
	],
});
