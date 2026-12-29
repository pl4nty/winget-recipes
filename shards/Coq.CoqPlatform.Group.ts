export default {
	'Coq.CoqPlatform': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'rocq-prover',
			repo: 'platform',
			method: 'api-latest',
			assetRegex: /^signed_Rocq-Platform-release-[\d.]+-version\.[\d.]+-Windows-x86_64\.exe$/i,
		},
	}),
	'Coq.CoqPlatform.Beta': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'rocq-prover',
			repo: 'platform',
			method: 'api-sort',
			assetRegex:
				/^(?:Rocq\-Platform\-release\-\d+\.\d+\.\d+\-version\.\d+\.\d+\.\d+\.\d+\-Windows\-x86_64\-UNSIGNED\.exe)$/i,
		},
	}),
};
