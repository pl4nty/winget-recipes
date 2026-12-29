export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aleksandrreva-eng',
		repo: 'llm-test-bench',
	},
	urls: [
		'https://github.com/aleksandrreva-eng/llm-test-bench/releases/download/v{version}/LLMTestBench-{version}.msi',
	],
});
