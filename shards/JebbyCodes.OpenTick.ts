export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JebbyCodes',
		repo: 'OpenTick',
	},
	urls: [
		'https://github.com/JebbyCodes/OpenTick/releases/download/v{version}/OpenTick_{version}_x64_en-US.msi',
	],
});
