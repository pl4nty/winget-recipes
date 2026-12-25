export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JTechMe',
		repo: 'JumpGo-for-Windows',
	},
	urls: [
		'https://github.com/JTechMe/JumpGo-for-Windows/releases/download/{github.rawTag}/JGSetup.msi',
	],
});
