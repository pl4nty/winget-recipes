export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DevelopersCommunity',
		repo: 'cmake-luajit',
	},
	urls: [
		'https://github.com/DevelopersCommunity/cmake-luajit/releases/download/{github.rawTag}/LuaJIT-{version}-win64.msi',
	],
});
