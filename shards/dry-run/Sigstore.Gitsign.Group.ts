function gitsign(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'sigstore',
			repo: 'gitsign',
		},
		urls: [
			`https://github.com/sigstore/gitsign/releases/download/v{version}/gitsign${file}_{version}_windows_amd64.exe`,
			`https://github.com/sigstore/gitsign/releases/download/v{version}/gitsign${file}_{version}_windows_arm64.exe`,
		],
	});
}

export default {
	'Sigstore.Gitsign': gitsign(''),
	'Sigstore.Gitsign.CredentialCache': gitsign('-credential-cache'),
};
