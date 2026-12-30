export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api.releases.hashicorp.com/v1/releases/vault-radar/latest',
		path: 'version',
	},
	urls: [
		'https://releases.hashicorp.com/vault-radar/{version}/vault-radar_{version}_windows_arm64.zip',
		'https://releases.hashicorp.com/vault-radar/{version}/vault-radar_{version}_windows_amd64.zip',
	],
});
