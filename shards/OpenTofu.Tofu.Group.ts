function tofu(tagRegex: RegExp) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'opentofu',
			repo: 'opentofu',
			method: 'api-list',
			kind: 'prerelease',
			tagRegex,
		},
		urls: [
			'https://github.com/opentofu/opentofu/releases/download/{github.rawTag}/tofu_{version}_windows_386.zip',
			'https://github.com/opentofu/opentofu/releases/download/{github.rawTag}/tofu_{version}_windows_amd64.zip',
		],
	});
}

export default {
	'OpenTofu.Tofu.Beta': tofu(/^v(?=.*-beta\d+$)/),
	'OpenTofu.Tofu.RC': tofu(/^v(?=\d+(?:\.\d+)+-rc\d+$)/),
};
