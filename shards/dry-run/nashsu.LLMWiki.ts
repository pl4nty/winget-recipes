export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nashsu',
		repo: 'llm_wiki',
	},
	urls: [
		'https://github.com/nashsu/llm_wiki/releases/download/v{version}/LLM.Wiki_{version}_x64-setup.exe',
		'https://github.com/nashsu/llm_wiki/releases/download/v{version}/LLM.Wiki_{version}_x64_en-US.msi',
	],
});
