export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ryan-AI-Studios',
		repo: 'Ledgerful',
	},
	urls: [
		'https://github.com/Ryan-AI-Studios/Ledgerful/releases/download/v{version}/ledgerful-x86_64-pc-windows-msvc.zip',
	],
});
