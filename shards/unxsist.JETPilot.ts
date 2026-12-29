export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'unxsist',
		repo: 'jet-pilot',
	},
	urls: [
		'https://github.com/unxsist/jet-pilot/releases/download/v{version}/JET.Pilot_{version}_x64-setup.exe',
		'https://github.com/unxsist/jet-pilot/releases/download/v{version}/JET.Pilot_{version}_x64_en-US.msi',
	],
});
