export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'madoiscool',
		repo: 'LuaTools',
	},
	urls: [
		{
			url: 'https://github.com/madoiscool/LuaTools/releases/download/v{version}/LuaTools-win-Portable.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
