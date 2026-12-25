export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '1357310795',
		repo: 'TboxWebdav',
	},
	urls: [
		'https://github.com/1357310795/TboxWebdav/releases/download/v{version}/TboxWebdav.Server.AspNetCore-win-x86-no-runtime.zip',
		'https://github.com/1357310795/TboxWebdav/releases/download/v{version}/TboxWebdav.Server.AspNetCore-win-x64-no-runtime.zip',
		'https://github.com/1357310795/TboxWebdav/releases/download/v{version}/TboxWebdav.Server.AspNetCore-win-arm64-no-runtime.zip',
	],
});
