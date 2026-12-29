export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Sam7',
		repo: 'ContentPick',
	},
	urls: [
		'https://github.com/Sam7/ContentPick/releases/download/v{version}/ContextPick_{version}_x64-setup.exe',
	],
});
