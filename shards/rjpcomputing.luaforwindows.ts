export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rjpcomputing',
		repo: 'luaforwindows',
	},
	version: '{version|-|.}',
	urls: [
		'https://github.com/rjpcomputing/luaforwindows/releases/download/{github.rawTag}/LuaForWindows_{github.rawTag}.exe',
	],
});
