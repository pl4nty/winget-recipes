export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'token2',
		repo: 'fido2-manage',
	},
	urls: [
		'https://github.com/token2/fido2-manage/releases/download/{version}/Token2-key-manager_{version}_Windows.zip',
	],
});
