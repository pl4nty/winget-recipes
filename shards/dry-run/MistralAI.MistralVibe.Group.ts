export default {
	'MistralAI.MistralVibe': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'mistralai',
			repo: 'mistral-vibe',
			method: 'api-sort',
			perPage: 100,
			tagRegex: /^v?(?=\d)/,
			assetRegex: /^vibe-windows-x86_64-[\w.+-]+\.zip$/i,
		},
	}),
	'MistralAI.MistralVibe.ACP': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'mistralai',
			repo: 'mistral-vibe',
		},
		urls: [
			'https://github.com/mistralai/mistral-vibe/releases/download/v{version}/vibe-acp-windows-x86_64-{version}.zip',
		],
	}),
};
