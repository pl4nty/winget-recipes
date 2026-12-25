export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PsyChonek',
		repo: 'SqlPlanForDummies',
	},
	urls: [
		'https://github.com/PsyChonek/SqlPlanForDummies/releases/download/v{version}/SqlPlanForDummies_{version}_x64_en-US.msi',
		'https://github.com/PsyChonek/SqlPlanForDummies/releases/download/v{version}/SqlPlanForDummies_{version}_arm64_en-US.msi',
	],
});
