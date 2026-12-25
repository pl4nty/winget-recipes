export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ataraxy-Labs',
		repo: 'sem',
	},
	urls: ['https://github.com/Ataraxy-Labs/sem/releases/download/v{version}/sem-windows-x86_64.zip'],
});
